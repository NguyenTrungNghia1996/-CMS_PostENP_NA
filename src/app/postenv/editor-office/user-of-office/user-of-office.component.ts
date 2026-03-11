import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { PageModel } from '../../models/models';
import { UserOfOfficeService } from './user-of-office.service';

@Component({
  selector: 'app-user-of-office',
  templateUrl: './user-of-office.component.html',
  styleUrls: ['./user-of-office.component.scss']
})
export class UserOfOfficeComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  searchModel: PageModel = new PageModel();
  searchAccountModel: PageModel = new PageModel();
  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  isUpdate = false;
  formData: FormGroup;
  isSubmit = false;
  isAdmin = 0;
  userId = 0;
  public checkTotal: boolean = true;

  constructor(
    private _formBuilder: FormBuilder,
    private _modalService: NgbModal,
    private _userOfOfficeService: UserOfOfficeService,
    private _toastr: ToastrService,
  ) {
    this.pageTitle = [{ label: 'Quản lý tài khoản cấp thẻ', path: '/', active: true }];
    this.formData = this._formBuilder.group({
      id: [null],
      firstName: ['', [Validators.required, Validators.maxLength(200)]],
      total: [null, [Validators.required, Validators.min(1), Validators.max(500), Validators.pattern("^[0-9]*$")]],
      isGenerated: [null],
    });
    this.isAdmin = JSON.parse(localStorage.getItem('currentUser') || '{}').isAdmin;
  }

  get f() {
    return this.formData.controls;
  }

  onGetList() {
    this._userOfOfficeService.onGetList(this.searchModel)
      .subscribe(result => {
        const keySearch = this.searchModel.keyWord;
        this.searchModel = result;
        this.searchModel.keyWord = keySearch;
      });
  }

  onDelete(item: any) {
    Swal.fire({
      title: 'Xóa tài khoản cấp thẻ',
      text: 'Bạn có muốn xóa tài khoản cấp thẻ ' + item.firstName,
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
        this.onDeleteConfirm(item.id);
      }
    });
  }

  onDeleteConfirm(id: number) {
    this._userOfOfficeService.onDelete(id)
      .subscribe(result => {
        this._toastr.success('Xóa tài khoản thành công!', 'Thành công', {
          timeOut: 2000,
        });
        this.onGetList();
      });
  }

  onPageChange(numberPage: number) {
    this.searchModel.pageNumber = numberPage;
    this.onGetList();
  }

  onAddOrEdit() {
    this.isSubmit = true;
    if (this.formData.invalid) {
      return;
    }
    if (!Number.isInteger(this.formData.value.total)) {
      this.checkTotal = false;
    }

    this._userOfOfficeService.onAddOrEdit(this.formData).subscribe(result => {
      this.formData.patchValue(result);
      this._modalService.dismissAll('Thành Công!');
      this.onGetList();
    });
  }

  openModal(content: any, id?: number) {
    this.isSubmit = false;
    this.formData.reset();
    if (id) {
      this.isUpdate = true;
      this._userOfOfficeService.onGetDetail(id)
        .subscribe(result => {
          this.formData.patchValue(result);
        });
    } else {
      this.isUpdate = false;
    }
    return this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', animation: false, size: 'lg' });
  }

  onSend(item: any) {
    Swal.fire({
      title: 'Gửi tài khoản cấp thẻ',
      text: 'Bạn có muốn gửi tài khoản cấp thẻ ' + item.firstName,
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
        this._userOfOfficeService.onSend(item.id)
          .subscribe(result => {
            this.onGetList();
          });
      }
    });
  }

  onAgree(item: any) {
    Swal.fire({
      title: 'Duyệt tài khoản cấp thẻ',
      text: 'Bạn có muốn duyệt tài khoản cấp thẻ ' + item.firstName,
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
        this._userOfOfficeService.onAgree(item.id)
          .subscribe(result => {
            this.onGetList();
          });
      }
    });
  }

  onRefuse(item: any) {
    Swal.fire({
      title: 'Từ chối tài khoản cấp thẻ',
      text: 'Bạn có muốn từ chối tài khoản cấp thẻ ' + item.firstName,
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
        this._userOfOfficeService.onRefuse(item.id)
          .subscribe(result => {
            this.onGetList();
          });
      }
    });
  }

  onGenerate(item: any) {
    Swal.fire({
      title: 'Tạo tài khoản cấp thẻ',
      text: 'Bạn có muốn tự tạo tài khoản cấp thẻ ' + item.firstName,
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
        this._userOfOfficeService.onGenerate(item.id)
          .subscribe(result => {
            this.onGetList();
          });
      }
    });
  }

  onGetListAccount(id: number) {
    this._userOfOfficeService.onGetListAccount(id, this.searchAccountModel)
      .subscribe(result => {
        const keySearch = this.searchAccountModel.keyWord;
        this.searchAccountModel = result;
        this.searchAccountModel.keyWord = keySearch;
      });
  }

  openModalAccount(content: any, id: number) {
    this.userId = id;
    this._userOfOfficeService.onGetListAccount(id, this.searchAccountModel)
      .subscribe(result => {
        const keySearch = this.searchAccountModel.keyWord;
        this.searchAccountModel = result;
        this.searchAccountModel.keyWord = keySearch;
      });
    return this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', animation: false, size: 'lg' });
  }

  onPageChangeAccount(numberPage: number) {
    this.searchAccountModel.pageNumber = numberPage;
    this.onGetListAccount(this.userId);
  }

  onExport(id: number) {
    this._userOfOfficeService.onExport(id).subscribe(result => {
      window.open(this.baseUrl + result.path);
      this._toastr.success('Export file thành công!', 'Thành công', {
        timeOut: 2000
      })
    });
  }

  ngOnInit(): void {
    this.onGetList();
  }

}
