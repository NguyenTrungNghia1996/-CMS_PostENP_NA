import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { FormService } from 'src/app/core/service/form.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import Swal from 'sweetalert2';
import { AuthorModel } from '../../models/author';
import { PageModel } from '../../models/models';
import { AuthorService } from './manager-author.service';

@Component({
  selector: 'app-manager-author',
  templateUrl: './manager-author.component.html',
  styleUrls: ['./manager-author.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class ManagerAuthorComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public pagingModel: PageModel = new PageModel();
  public isUpdate: boolean = false;
  public ojbDateMax: any;
  public isValidate: boolean = false;
  public formDataAuthor: FormGroup;
  public idAuthor: number = -1;
  public dataModelAuthor: AuthorModel = new AuthorModel();
  public minDate: any = {
    day: 1,
    month: 1,
    year: 1950,
  };

  constructor(
    private _authorService: AuthorService,
    private _toastrService: ToastrService,
    private modalService: NgbModal,
    private _formBuilder: FormBuilder,
    private _formService: FormService
  ) {
    const dateConvert = moment(new Date().setDate(new Date().getDate() - 1)).format('DD/MM/yyyy');
    const dateSplit = dateConvert.split('/');
    const objectDateMax = {
      day: parseInt(dateSplit[0]),
      month: parseInt(dateSplit[1]),
      year: parseInt(dateSplit[2]),
    }
    this.ojbDateMax = objectDateMax;
    this.formDataAuthor = this._formBuilder.group({
      id: [null],
      fullName: [null, [Validators.required, Validators.maxLength(200)]],
      phone: [null, [Validators.maxLength(10), Validators.pattern(/(03|05|07|08|09|02)+([0-9]{8})\b/)]],
      email: [null, [Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      address: [null],
      birthday: [null],
      editorialOfficeName: [null, [Validators.maxLength(255)]],
    });
    this.pageTitle = [{ label: 'Quản lý tác giả', path: '/news/copyright-notice', active: true }];
  }

  ngOnInit(): void {
    this.onGetListDataAuthor();
  }

  onGetListDataAuthor() {
    this._authorService.getListAuthor(this.pagingModel)
      .subscribe(data => {
        const keySearch = this.pagingModel.keyWord;
        this.pagingModel.result = data.data.result;
        this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
        this.pagingModel.keyWord = keySearch;
        this.pagingModel.totalRecords = data.data.totalItemCount;
      });
  }

  paginate(event: any) {
    this.pagingModel.page = event;
    this.onGetListDataAuthor();
  }

  onGetFormAddOrEditAuthor(content: any, id: number) {
    this.isValidate = false;
    if (id > 0) {
      this.isUpdate = true;
      this.formDataAuthor.value.id = id;
      this.onGeDetailAuthor(id);
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    } else {
      this.isUpdate = false;
      this.formDataAuthor.reset();
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    }
  }

  onAddOrEditAuthor() {
    this._formService.onTrimDataForm(this.formDataAuthor);
    this.isValidate = true;
    if (this.formDataAuthor.valid) {
      if (typeof this.formDataAuthor.value.birthDay === 'string') {
        const dateConvert = this.formDataAuthor.value.birthday.split('/');
        const objsDateConvert = {
          day: parseInt(dateConvert[0]),
          month: parseInt(dateConvert[1]),
          year: parseInt(dateConvert[2]),
        }
        this.formDataAuthor.value.birthday = objsDateConvert;
      }
      if (typeof this.formDataAuthor.value.birthday === 'object') {
        this.formDataAuthor.value.birthday = this.convertDate;
      }
      this.dataModelAuthor = Object.assign(this.dataModelAuthor, this.formDataAuthor.value as AuthorModel);
      if (this.idAuthor > 0) {
        this._authorService.addOrEditAuthor(this.dataModelAuthor)
          .subscribe(data => {
            this._toastrService.success('Cập nhật tác giả thành công!', 'Thành công', {
              timeOut: 2000,
            })
            this.modalService.dismissAll('Thành công !');
            this.isValidate = false;
            this.onGetListDataAuthor();
          });
      } else {
        if (!this.formDataAuthor.value.id) {
          this.dataModelAuthor.id = 0;
        }
        this._authorService.addOrEditAuthor(this.dataModelAuthor)
          .subscribe(data => {
            this._toastrService.success('Thêm mới tác giả thành công!', 'Thành công', {
              timeOut: 2000,
            });
            this.modalService.dismissAll('Thành công !');
            this.isValidate = false;
            this.onGetListDataAuthor();
          });
      }
    }

  }

  onDeleteAuthor(item: any) {
    Swal.fire({
      title: 'Xóa tác giả',
      text: 'Bạn có muốn xóa tác giả ' + item.fullName,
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
        this.onDelete(item.id);
      }
    });
  }

  onDelete(id: number) {
    this._authorService.deleteAuthor(id)
      .subscribe(data => {
        this._toastrService.success('Xóa tác giả thành công!', 'Thành công', {
          timeOut: 2000,
        });
        this.onGetListDataAuthor();
      });
  }
  onGeDetailAuthor(id: number) {
    this._authorService.detailAuthor(id)
      .subscribe(data => {
        if (data.data.birthday) {
          const convertDate = moment(data.data.birthday).format('DD/MM/yyyy')
          const arrDate = convertDate.split('/');
          const objDate = {
            day: parseInt(arrDate[0]),
            month: parseInt(arrDate[1]),
            year: parseInt(arrDate[2]),
          }
          data.data.birthday = objDate;
        }
        this.formDataAuthor.patchValue(data.data);
      });
  }
  get f() {
    return this.formDataAuthor.controls;
  }
  get convertDate() {
    if (this.formDataAuthor.value.birthday)
      return `${this.formDataAuthor.value.birthday.day}/${this.formDataAuthor.value.birthday.month}/${this.formDataAuthor.value.birthday.year}`;
    else
      return '';
  }


}
