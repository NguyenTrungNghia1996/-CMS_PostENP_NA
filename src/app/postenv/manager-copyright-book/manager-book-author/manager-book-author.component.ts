import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CroppedEvent } from 'ngx-photo-editor';
import { ImageHandler, Options } from 'ngx-quill-upload';
import { ToastrService } from 'ngx-toastr';
import Quill from 'quill';
import { FormService } from 'src/app/core/service/form.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { BookAuthorModel, PageModel } from '../../models/bookAuthor';
import { ManagerBookAuthorService } from './manager-book-author.service';
import { finalize } from 'rxjs/operators';
import moment from 'moment';

Quill.register('modules/imageHandler', ImageHandler);

@Component({
  selector: 'app-manager-book-author',
  templateUrl: './manager-book-author.component.html',
  styleUrls: ['./manager-book-author.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ManagerBookAuthorComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  authorList: PageModel = new PageModel();
  modelAuthor: BookAuthorModel = new BookAuthorModel();
  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  isUpdate = false;
  formDataAuthor: FormGroup;
  isShowValidate = false;
  idAuthor: number = 0;
  currentImage: any;
  isLoading: boolean = false;
  imageChangedEvent: any;
  ojbDateMax: any;
  minDate: any = {
    day: 1,
    month: 1,
    year: 1950,
  };

  quillConfig = {
    imageHandler: {} as Options,
  }; 

  constructor(
    private _bookAuthorService: ManagerBookAuthorService,
    private _formBuilder: FormBuilder,
    private _modalService: NgbModal,
    private _toastrService: ToastrService,
    private _formService: FormService
  ) {
    this.pageTitle = [{ label: 'Quản lý tác giả', path: '/', active: true }];
    this.formDataAuthor = this._formBuilder.group({
      id: [null],
      fullName: [
        this.modelAuthor.fullName,
        [
          Validators.required,
          Validators.maxLength(200),
          Validators.minLength(2)
        ]
      ],
      address: [
        this.modelAuthor.address,
        [
          Validators.maxLength(400),
          Validators.minLength(2)
        ]
      ],
      phone: [
        this.modelAuthor.phone,
        [
          Validators.pattern(/(03|05|07|08|09|02)+([0-9]{8})\b/),
          Validators.minLength(10),
          Validators.maxLength(10)
        ]
      ],
      email: [
        this.modelAuthor.email,
        [
          Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$"),
          Validators.maxLength(200),
          Validators.minLength(5)
        ]
      ],
      birthday: [],
      imageData: [null]
    });
  }

  get f() {
    return this.formDataAuthor.controls;
  }

  get getDate() {
    return `${this.formDataAuthor.value.birthday.day}/${this.formDataAuthor.value.birthday.month}/${this.formDataAuthor.value.birthday.year}`;
  }

  onGetAuthorList() {
    this.authorList.keyWord = this.authorList.keyWord.trim();
    this._bookAuthorService.getListBookAuthor(this.authorList)
      .pipe(finalize(() => { }))
      .subscribe(data => {
        const keySearch = this.authorList.keyWord;
        this.authorList = data.data;
        this.authorList.keyWord = keySearch;
      })
  }

  onOpenDialog(content: any) {
    this.currentImage = "";
    this.isShowValidate = false;
    this.formDataAuthor.reset();
    this.imageChangedEvent = null;
    return this._modalService.open(content, {
      ariaLabelledBy: "modal-basic-title",
      animation: false,
      size: "lg",
    });
  }

  onPageChange(numberPage: number) {
    this.authorList.pageNumber = numberPage;
    this.onGetAuthorList();
  }

  onAddOrEdit() {
    this._formService.onTrimDataForm(this.formDataAuthor);
    this.isShowValidate = true;
    if (!this.formDataAuthor.value.id) {
      this.formDataAuthor.value.id = 0;
    }
    this.formDataAuthor.value.imageData = this.modelAuthor.fileData;
    if (this.formDataAuthor.valid) {
      if (this.formDataAuthor.value.birthday != null && typeof this.formDataAuthor.value.birthday === 'string') {
        const dateConvert = this.formDataAuthor.value.birthday.split('/');
        const objsDateConvert = {
          day: parseInt(dateConvert[0]),
          month: parseInt(dateConvert[1]),
          year: parseInt(dateConvert[2]),
        }
        this.formDataAuthor.value.birthday = objsDateConvert;
      }
      if (this.formDataAuthor.value.birthday != null && typeof this.formDataAuthor.value.birthday === 'object') {
        this.formDataAuthor.value.birthday = this.getDate;
      }
      this._bookAuthorService
        .addOrEdit(this.formDataAuthor.value)
        .subscribe((data) => {
          this._toastrService.success(
            `${this.idAuthor ? "Cập nhật" : "Thêm mới"} tác giả thành công!`,
            "Thành công",
            {
              timeOut: 2000,
            }
          );
          this.onGetAuthorList();
          this._modalService.dismissAll("Thành công !");
          this.isShowValidate = false;
          this.currentImage = "";
        });
    }
  }

  onGetFormAddOrEditAuthor(modal: any, id: number) {
    this.currentImage = "";
    this.imageChangedEvent = null;
    this.idAuthor = id;
    if (this.idAuthor > 0) {
      this.isUpdate = true;
      this.isShowValidate = false;
      this._bookAuthorService.getDetailBookAuthor(id).subscribe((data) => {
        this._modalService.open(modal, {
          ariaLabelledBy: "modal-basic-title",
          size: "lg",
        });
        if (data.data.birthday) {
          const date = moment(data.data.birthday).format('DD/MM/yyyy').split('/')
          const objectDate = {
            day: parseInt(date[0]),
            month: parseInt(date[1]),
            year: parseInt(date[2]),
          }
          data.data.birthday = objectDate;
        }
        this.formDataAuthor.patchValue(data.data);
        this.modelAuthor = data.data;
        if (data.data.image) {
          this.modelAuthor.fileData = this.baseUrl + data.data.image;
          this.currentImage = this.baseUrl + data.data.image;
        }
      });
    } else {
      this.isUpdate = false;
      this.formDataAuthor.reset();
      this._modalService.open(modal, {
        ariaLabelledBy: "modal-basic-title",
        size: "lg",
      });
      this.isShowValidate = false;
    }
  }

  onDeleteMsg(item: any) {
    Swal.fire({
      title: 'Xóa tác giả',
      text: 'Bạn có muốn xóa tác giả',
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
        this.onDeleteAuthor(item.id);
      }
    });
  }

  onDeleteAuthor(item: any) {
    Swal.fire({
      title: "Xóa tác giả " + item.fullName,
      text: "Bạn có muốn xóa tác giả này?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Hủy bỏ",
      confirmButtonText: "Đồng ý",
      customClass: {
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-danger ml-1",
      },
    }).then((result: { isConfirmed: any }) => {
      if (result.isConfirmed) {
        this.onDelete(item.id);
      }
    });
  }

  onDelete(id: number) {
    this._bookAuthorService.deleteBookAuthor(id).subscribe((data) => {
      this._toastrService.success("Xóa tác giả thành công!", "Thành công", {
        timeOut: 2000,
      });
      this.onGetAuthorList();
    });
  }

  errorHandler($event: any) {
    $event.target.src = '../../../../assets/images/default-loading-image.png';
  }

  onSelect(event: any) {
    this.imageChangedEvent = event;
    this.isLoading = false;
  }

  imageCropped(event: CroppedEvent) {
    this.currentImage = event.base64;
    this.modelAuthor.fileData = event.file
    if (event.file) {
      if (event.file?.size > 5242880) {
        this._toastrService.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
          timeOut: 2000
        });
        return;
      }
    }
  }

  ngOnInit(): void {
    this.onGetAuthorList();
  }

}
