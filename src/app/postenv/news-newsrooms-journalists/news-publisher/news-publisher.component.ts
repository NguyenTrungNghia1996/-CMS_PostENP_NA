import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CroppedEvent } from 'ngx-photo-editor';
import { Options } from 'ngx-quill-upload';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { PageModel } from '../../models/editor-office.model';
import { NewsNewsroomsJournalistService } from '../news-newsrooms-journalist.service';

@Component({
  selector: 'app-news-publisher',
  templateUrl: './news-publisher.component.html',
  styleUrls: ['./news-publisher.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class NewsPublisherComponent implements OnInit {
  public listPublishingOffice: PageModel = new PageModel();
  public pageTitle: BreadcrumbItem[] = [];
  public idPublishingOffice: any = null;
  public formDataPublishingOffice: FormGroup;
  public apiBase = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  public isValidate: boolean = false;
  public currentImage: any = '';
  public imageChangedEvent: any;
  public quillConfig = {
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
        return this._apiService.onUploadFilePublisingOffice(file).then(result => {
          return this.apiBase + result.data;
        });
      },
      accepts: ['png', 'jpg', 'jpeg', 'jfif']
    } as Options,
  };

  constructor(
    private _formBuilder: FormBuilder,
    private _apiService: NewsNewsroomsJournalistService,
    private _modalService: NgbModal,
    private _toastr: ToastrService,
  ) {
    this.pageTitle = [{ label: 'Nhà xuất bản', path: '/', active: true }];
    this.formDataPublishingOffice = this._formBuilder.group({
      id: [this.idPublishingOffice],
      name: ['', [Validators.required]],
      description: [''],
      fileData: [],
      image: []
    });
    this.listPublishingOffice.firstItemOnPage = 1;
  };

  onGeListPublishingOffice() {
    this.listPublishingOffice.keyWord = this.listPublishingOffice.keyWord.trim();
    this._apiService.getListPublisingOffice(this.listPublishingOffice).subscribe(success => {
      this.listPublishingOffice.result = success.result;
      this.listPublishingOffice.firstItemOnPage = success.firstItemOnPage;
      this.listPublishingOffice.totalItemCount = success.totalItemCount;
    })
  };

  onGetFormAddOrEdit(content: any, item: any) {
    this.currentImage = null;
    this.imageChangedEvent = null; // không hiển thị crop ảnh lại lần nữa
    this.isValidate = false;
    this.formDataPublishingOffice.reset();
    if (item) {
      this.idPublishingOffice = item.id;
    } else {
      this.idPublishingOffice = null;
    }
    if (this.idPublishingOffice) {
      this.onGetDetailPublishingOffice(this.idPublishingOffice);
    }
    this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'xl' })
  };

  onSubmitAddOrEdit() {
    this.isValidate = true;
    if (!this.formDataPublishingOffice.value.fileData && !this.formDataPublishingOffice.value.image) {
      this._toastr.error('Ảnh nhà xuất bản không được để trống!', 'Lỗi', {
        timeOut: 2000
      });
    }
    if (this.formDataPublishingOffice.valid && (this.formDataPublishingOffice.value.fileData || this.formDataPublishingOffice.value.image)) {
      this._apiService.addOrEditPublishingOffice(this.formDataPublishingOffice.value).subscribe(success => {
        this._toastr.success(this.idPublishingOffice ? 'Cập nhật nhà xuất bản thành công' : 'Thêm mới nhà xuất bản thành công!', 'Thành công!');
        this.onGeListPublishingOffice();
        this._modalService.dismissAll();
      });
    };
  }

  onDeletePublishingOffice(item: any) {
    Swal.fire({
      title: 'Xóa nhà xuất bản',
      text: 'Bạn có muốn xóa nhà xuất bản',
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
        this._apiService.deletePublishingOffice(item.id).pipe().subscribe(data => {
          this._toastr.success('Xóa nhà xuất bản thành công', 'Thành công', {
            timeOut: 2000,
          });
          this.onGeListPublishingOffice();
        })
      }
    });
  };

  onGetDetailPublishingOffice(id: number) {
    this._apiService.getDetailPublishingOffice(id).subscribe(success => {
      this.currentImage = this.apiBase + success.data.image;
      this.formDataPublishingOffice.patchValue(success.data);
    })
  };

  onPageChange(numberPage: number) {
    this.listPublishingOffice.pageNumber = numberPage;
    this.onGeListPublishingOffice();
  };

  get validate() {
    return this.formDataPublishingOffice.controls;
  };

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/default-image.png';
  };

  onSelect(event: any) {
    this.imageChangedEvent = event;
  };

  imageCropped(event: CroppedEvent) {
    if (event.file) {
      if (event.file?.size > 5242880) {
        this._toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
          timeOut: 2000
        });
        return;
      };
    }
    this.currentImage = event.base64;
    this.formDataPublishingOffice.get('fileData')?.setValue(event.file);
  }

  ngOnInit(): void {
    this.onGeListPublishingOffice();
  };

}
