import { Component, OnInit, TemplateRef, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CroppedEvent } from 'ngx-photo-editor';
import { Options } from 'ngx-quill-upload';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import { EditorOfficeService } from '../../editor-office/editor-office.service';
import { PageModel } from '../../models/models';
import { NewsModel } from '../../models/news-managerment';
import { BookOfEditorService } from './book-of-editor.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-book-of-editor',
  templateUrl: './book-of-editor.component.html',
  styleUrls: ['./book-of-editor.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class BookOfEditorComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  pagingModel: PageModel = new PageModel();
  isUpdate = false;
  formData: FormGroup;
  submitted = false;
  baseApi = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  journaList: any = [];
  publishList: any = [];
  public lstCategory: any = [];
  imageData: any;
  currentImage: any = '';
  modelNews: NewsModel = new NewsModel();
  quillConfig = {
    toolbar: [
      [{ font: [] }, { size: [] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ script: "super" }, { script: "sub" }],
      [{ header: [!1, 1, 2, 3, 4, 5, 6] }, "blockquote", "code-block"],
      [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
      ["direction", { align: [] }],
      ["link", "image", "video"],
      ["clean"]
    ],
    imageHandler: {
      upload: (file: File) => {
        return this._editorOfficeService.onUploadFile(file).then(result => {
          return this.baseApi + result.data;
        });
      },
      accepts: ['png', 'jpg', 'jpeg', 'jfif']
    } as Options,
  };

  constructor(
    private _formBuilder: FormBuilder,
    private _bookOfEditorService: BookOfEditorService,
    private _toastr: ToastrService,
    private _modalService: NgbModal,
    private _editorOfficeService: EditorOfficeService,
  ) {
    this.pageTitle = [{ label: 'Giới thiệu nhà báo', path: '/news-newsroom-journalists/journalist-profile' }, { label: 'Tác phẩm của nhà báo', path: '/', active: true }];
    this.formData = this._formBuilder.group({
      id: [null],
      name: [null, [Validators.required, Validators.maxLength(250)]],
      image: [null,],
      imageData: [null],
      journalistId: [null, [Validators.required, Validators.maxLength(200)]],
      publishingCompanyId: [null],
      tags: [null, [Validators.maxLength(1000)]],
      description: [null],
      categoriesIds: [null],
      isBook: [false],
      IsHot: [false]
    });
  };

  get f() {
    return this.formData.controls;
  };

  onGetData() {
  };

  openModalWithSize(content: TemplateRef<NgbModal>, size: string, id?: number) {
    this.submitted = false;
    this.formData.reset({
      id: null,
      name: null,
      image: null,
      imageData: null,
      journalistId: null,
      publishingCompanyId: null,
      tags: null,
      description: null,
      categoriesId: null,
      isBook: false,
      IsHot: false,
    })
    this.imageData = null;
    this.currentImage = null;
    if (id) {
      this._bookOfEditorService.getDetail(id)
        .subscribe(result => {
          this.formData.value.imageData = result.image;
          this.formData.patchValue(result);
        });
    }
    this._modalService.open(content, { size: size });
  };

  errorHandler($event: any) {
    $event.target.src = '/assets/images/books/book-default.png';
  };

  onGetJournaListitem() {
    this._bookOfEditorService.getJournaListitem()
      .subscribe(result => {
        this.journaList = result.data;
      });
  };

  onGetPublishCompanyListitem() {
    this._bookOfEditorService.getPublishCompanyListitem()
      .subscribe(result => {
        this.publishList = result;
      });
  };

  onGetBooks() {
    this.pagingModel.keyWord = this.pagingModel.keyWord.trim();
    this._bookOfEditorService.getBooks(this.pagingModel)
      .subscribe(data => {
        this.pagingModel.result = data.result;
        this.pagingModel.firstItemOnPage = data.firstItemOnPage;
        this.pagingModel.totalItemCount = data.totalItemCount;
      });
  };

  onSelect(event: any) {
    this.imageData = event;
  };

  imageCropped(event: CroppedEvent) {
    this.currentImage = event.base64;
    this.formData.controls['imageData'].setValue({
      fileData: event.base64?.split("base64,")[1],
      type: event.file?.type,
      name: event.file?.name,
    });
    this.modelNews.fileData = event.file
    if (event.file) {
      if (event.file?.size > 5242880) {
        this._toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
          timeOut: 2000
        });
        return;
      }
    }
  };

  onAddOrEdit() {
    this.submitted = true;
    if (this.formData.value.imageData == null && this.formData.value.image == null) {
      this._toastr.error('Không được để trống ảnh!', 'Lỗi', {
        timeOut: 2000
      });
    }
    if (this.formData.valid && (this.formData.value.imageData != null || this.formData.value.image != null)) {
      if(typeof this.formData.value.categoriesIds != 'string'){
        this.formData.value.categoriesIds = JSON.stringify(this.formData.value.categoriesIds);
      }
      this._bookOfEditorService.addOrEdit(this.formData.value)
        .subscribe(result => {
          if(this.formData.value?.id){
            this._toastr.success('Cập nhật tác phẩm thành công!', 'Thành công', {
              timeOut: 2000
            });
          }else{
            this._toastr.success('Thêm mới tác phẩm thành công!', 'Thành công', {
              timeOut: 2000
            });
          }
          
          this._modalService.dismissAll();
          this.onGetBooks();
        });
    }
  };

  onPageChange(numberPage: number) {
    this.pagingModel.pageNumber = numberPage;
    this.onGetBooks();
  }

  ngOnInit(): void {
    this.onGetJournaListitem();
    this.onGetPublishCompanyListitem();
    this.onGetBooks();
    this.onGetLstCategory();
  };

  onGetLstCategory() {
    this._bookOfEditorService.getLstCategory().subscribe(success => {
      this.lstCategory = success.data;
    })
  };

  onSetIsHot(id: number, e: any) {
    this._bookOfEditorService.setIsHot(id, e.target.checked).subscribe();
  };

  onComfirmDeleteBook(item: any) {
    Swal.fire({
      title: 'Xóa tác phẩm của nhà báo',
      text: 'Bạn có muốn xóa tác phẩm của nhà báo',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'Hủy bỏ',
      confirmButtonText: 'Đồng ý',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-danger ml-1'
      }
    }).then((result: { isConfirmed: any; }) => {
      if (result.isConfirmed) {
        this._bookOfEditorService.deleteBook(item.id).pipe().subscribe(data => {
          this._toastr.success('Xóa tác phẩm thành công!', 'Thành công', {
            timeOut: 2000,
          });
          this.onGetBooks();
        })
      }
    })
  }

}
