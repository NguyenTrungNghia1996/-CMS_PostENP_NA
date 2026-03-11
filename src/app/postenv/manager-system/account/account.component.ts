import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AccountService } from './account.serice';
import { PageModel, RsUser, UsersModel } from './account.model';
import { finalize, retry } from 'rxjs/operators';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { ActivatedRoute } from '@angular/router';
import moment from 'moment';
import { FormService } from 'src/app/core/service/form.service';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class AccountComponent implements OnInit {
  public listUser: PageModel = new PageModel();
  public modelUser: UsersModel = new UsersModel();
  public listRoles: any = [];
  public lstRolesRemake: any = [];
  public passwordTextType: boolean = false;
  public passwordTextTypeConfirm: boolean = false;
  public formModel: FormGroup;
  public validateFormAccount: boolean = false;
  private idUser: number = -1;
  public modelFormResetPassword: FormGroup;
  public nameAccount: string = "";
  public validateFormResetPassword: boolean = false;
  public modelRS: RsUser = new RsUser();
  public currentUser: any;
  public listEditorOffice: Array<[]> = [];
  public pageTitle: BreadcrumbItem[] = [];
  public formUpdateAccount: FormGroup;
  public validateFormUpdateAccount: boolean = false;
  public myDisabledCondition = true;
  public ojbDateMax: any;
  public minDate: any = {
    day: 1,
    month: 1,
    year: 1950,
  };

  constructor(
    private _accountService: AccountService,
    private modalService: NgbModal,
    private _formBuilder: FormBuilder,
    private toastr: ToastrService,
    private _route: ActivatedRoute,
    private _formService: FormService
  ) {
    this.formModel = this._formBuilder.group({
      username: [
        null,
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
          Validators.pattern(/^[A-Za-z0-9_]+$/)
        ]
      ],
      fullName: [null, [Validators.required, Validators.maxLength(200), Validators.minLength(2)]],
      email: [
        null,
        [
          Validators.maxLength(200),
          Validators.pattern("^[A-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")
        ]
      ],
      phone: [null],
      roles: [null, [Validators.required]],
      birthDay: [null],
      password: [null, [Validators.required, Validators.minLength(8), Validators.maxLength(200), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      confirmPassword: [null, [Validators.required, Validators.minLength(8)]],
      editorialOfficeId: [null, [Validators.required]]
    }, {
      validator: this.confirmedValidator('password', 'confirmPassword')
    });

    this.modelFormResetPassword = this._formBuilder.group({
      passwordNew: [this.modelRS.password, [Validators.minLength(8), Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/), Validators.maxLength(200)]],
      passwordConfirm: [this.modelRS.cfPassword, [Validators.minLength(8), Validators.required]]
    }, {
      validator: this.confirmedValidator('passwordNew', 'passwordConfirm')
    });

    this.formUpdateAccount = this._formBuilder.group({
      username: [this.modelUser.username, [Validators.required, Validators.required, Validators.pattern(/^[A-Za-z0-9_]+$/)]],
      fullName: [this.modelUser.fullName, [Validators.required, Validators.minLength(2), Validators.maxLength(200)]],
      email: [this.modelUser.email, [Validators.required, Validators.pattern("^[A-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      phone: [this.modelUser.phone, [Validators.required, Validators.pattern(/(03|05|07|08|09|02)+([0-9]{8})\b/)]],
      roles: [this.modelUser.roles, [Validators.required]],
      birthDay: [this.modelUser.birthDay?.split("/"), [Validators.required]],
      editorialOfficeId: [this.modelUser.editorialOfficeId],
      editorialOfficeName: [],
      // roles: [this.modelUser.roles]
    });
    const dateConvert = moment(new Date().setDate(new Date().getDate() - 1)).format('DD/MM/yyyy')
    const dateSplit = dateConvert.split('/');
    const objectDateMax = {
      day: parseInt(dateSplit[0]),
      month: parseInt(dateSplit[1]),
      year: parseInt(dateSplit[2]),
    }
    this.ojbDateMax = objectDateMax;
    this.pageTitle = [{ label: 'Quản lý tài khoản', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetListUser();
    this.onGetListRole();
    this.onGetListEditorOffice();
  }
  onGetListUser() {
    this._accountService.getListUser(this.listUser).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        const keySearch = this.listUser.keyWord;
        this.listUser = data;
        this.listUser.keyWord = keySearch;
      }
    );
  }
  onPageChange(numberPage: number) {
    this.listUser.pageNumber = numberPage;
    this.onGetListUser();
  }
  onGetFormUpdateAccount(content: any, item: any) {
    if (item) {
      this.idUser = item.id;
      this.validateFormUpdateAccount = false;
      this._accountService.getDetailUser(item.id).pipe(
        finalize(() => {
        }),
      ).subscribe(
        data => {
          this.modelUser = data;
          if (data.birthDay) {
            const date = data.birthDay.split('/')
            const objectDate = {
              day: parseInt(date[0]),
              month: parseInt(date[1]),
              year: parseInt(date[2]),
            }
            data.birthDay = objectDate;
            this.formUpdateAccount.value.birthDay = objectDate;
          }
          this.formUpdateAccount.patchValue(data);
          this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
          if (data.editorialOfficeId != 1) {
            this.listRoles = this.lstRolesRemake.filter((x: any) => {
              return x.id != 1;
            })
          } else {
            this.listRoles = this.lstRolesRemake;
          }
        }
      );
    }
  }
  onGetFormAddAccount(content: any) {
    this.validateFormAccount = false;
    this.modelUser = new UsersModel();
    this.formModel.reset();
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });

  }
  onGetFormResetPasword(content: any, item: any,) {
    this.modelRS = new RsUser();
    this.modelFormResetPassword.reset();
    this.validateFormResetPassword = false;
    this.nameAccount = item.fullName;
    this.idUser = item.id;
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'md' });
  }

  onGetListRole() {
    this._accountService.getListRole().pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.lstRolesRemake = data.data;
      }
    );
  }

  onSubmitAddAccount() {
    this._formService.onTrimDataForm(this.formModel);
    this.validateFormAccount = true;
    if (this.formModel.valid) {
      if (typeof this.formModel.value.birthDay === 'string') {
        const dateConvert = this.formModel.value.birthDay.split('/');
        const objsDateConvert = {
          day: parseInt(dateConvert[0]),
          month: parseInt(dateConvert[1]),
          year: parseInt(dateConvert[2]),
        }
        this.formModel.value.birthDay = objsDateConvert;
      }
      if (typeof this.formModel.value.birthDay === 'object') {
        this.formModel.value.birthDay = this.getDate;
      }
      this._accountService.addOrEditUser(this.formModel.value).pipe(
        finalize(() => {
        }),
      ).subscribe(
        data => {
          this.toastr.success('Thêm mới tài khoản thành công!', 'Thành công', {
            timeOut: 2000,
          });
          this.onGetListUser();
          this.modalService.dismissAll('Thành Công !');
        }
      );
    }
  }
  onSubmitUpdateAccount() {
    this._formService.onTrimDataForm(this.formUpdateAccount);
    if (this.idUser > 0) {
      this.validateFormUpdateAccount = true;
      if (this.formUpdateAccount.valid) {
        this.formUpdateAccount.value.id = this.idUser;
        if (typeof this.formUpdateAccount.value.birthDay === 'string') {
          const dateConvert = this.formUpdateAccount.value.birthDay.split('/');
          const objsDateConvert = {
            day: parseInt(dateConvert[0]),
            month: parseInt(dateConvert[1]),
            year: parseInt(dateConvert[2]),
          }
          this.formUpdateAccount.value.birthDay = objsDateConvert;
        }
        if (typeof this.formUpdateAccount.value.birthDay === 'object') {
          this.formUpdateAccount.value.birthDay = this.getDateUpate;
        }
        this._accountService.addOrEditUser(this.formUpdateAccount.value).pipe(
          finalize(() => {
          }),
        ).subscribe(
          data => {
            this.toastr.success('Cập nhật tài khoản thành công!', 'Thành công', {
              timeOut: 2000,
            });
            this.onGetListUser();
            this.modalService.dismissAll('Thành Công !');
          },
        );
      }
    }
  }
  onSubmitRSPassowrd() {
    this._formService.onTrimDataForm(this.modelFormResetPassword);
    this.validateFormResetPassword = true;
    if (this.modelFormResetPassword.valid) {
      this.modelRS.id = this.idUser;
      this._accountService.resetPasswordUser(this.modelRS).pipe(
        finalize(() => {
        }),
      ).subscribe(
        data => {
          this.toastr.success('Đặt lại mật khẩu thành công!', 'Thành công', {
            timeOut: 2000,
          });
          this.onGetListUser();
          this.modalService.dismissAll('Thành Công !');
        }
      );
    }
  }

  confirmedValidator(controlName: string, matchingControlName: string) {
    return (formGroup: FormGroup) => {
      const control = formGroup.controls[controlName];
      const matchingControl = formGroup.controls[matchingControlName];
      if (matchingControl.errors && !matchingControl.errors.confirmedValidator) {
        return;
      }
      if (control.value !== matchingControl.value) {
        matchingControl.setErrors({ confirmedValidator: true });
      } else {
        matchingControl.setErrors(null);
      }
    };
  }

  onBlockAndOpenUser(item: any) {
    if (item.enable === true) {
      Swal.fire({
        title: 'Khóa tài khoản',
        text: 'Bạn có muốn khóa tài khoản ' + item.fullName,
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
          this.onLockAccountById(item.id, item.enable);
        }
      });
    } else {
      Swal.fire({
        title: 'Mở khóa tài khoản',
        text: 'Bạn có muốn mở khóa tài khoản' + item.fullName,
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
          this.onLockAccountById(item.id, item.enable);
        }
      });
    }
  }

  onLockAccountById(id: number, status: boolean,) {
    if (status === true) {
      this._accountService.lockUser(id).pipe(
        finalize(() => {
        }),
      ).subscribe(
        data => {
          this.toastr.success('Khóa tài khoản thành công!', 'Thành công', {
            timeOut: 2000,
          });
          this.onGetListUser();
        }
      );
    } else {
      this._accountService.openUser(id).pipe(
        finalize(() => {
        }),
      ).subscribe(
        data => {
          this.toastr.success('Mở khóa tài khoản thành công!', 'Thành cống', {
            timeOut: 2000,
          });
          this.onGetListUser();
        }
      );
    }

  }
  onGetListEditorOffice() {
    this._accountService.getListOfficeEditor().pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.listEditorOffice = data.data
      }
    );
  }

  get f() {
    return this.formModel.controls;
  }
  get cf() {
    return this.modelFormResetPassword.controls;
  }
  get ua() {
    return this.formUpdateAccount.controls;
  }
  get getDate() {
    if (this.formModel.value.birthDay)
      return `${this.formModel.value.birthDay.day}/${this.formModel.value.birthDay.month}/${this.formModel.value.birthDay.year}`;
    return null;
  }
  get getDateUpate() {
    if (this.formUpdateAccount.value.birthDay)
      return `${this.formUpdateAccount.value.birthDay.day}/${this.formUpdateAccount.value.birthDay.month}/${this.formUpdateAccount.value.birthDay.year}`;
    return null;
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/avatars/avatar.jpg';
  }

  onGetListRoleByEditorialOffice(e: any) {
    if (e.value != 1) {
      this.listRoles = this.lstRolesRemake.filter((x: any) => {
        return x.id != 1;
      })
    } else {
      this.listRoles = this.lstRolesRemake;
    }
  }

}
