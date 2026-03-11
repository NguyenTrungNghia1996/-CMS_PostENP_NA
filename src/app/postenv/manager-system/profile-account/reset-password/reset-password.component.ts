import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ProfileAccountService } from '../profile-account.service';
import { finalize } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/core/service/auth.service';
import { FormService } from 'src/app/core/service/form.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class ResetPasswordComponent implements OnInit {
  public isValidate: boolean = false;
  public passwordTextOld: boolean = false;
  public passwordTextNew: boolean = false;
  public passwordTextComfirm: boolean = false;
  public formRSData: FormGroup;

  constructor(
    private _formBuilder: FormBuilder,
    private _profileAccountService: ProfileAccountService,
    private _toastr: ToastrService,
    private _authenticationService: AuthenticationService,
    private _formService: FormService
  ) {
    this.formRSData = this._formBuilder.group({
      passwordOld: ['', [Validators.required, Validators.maxLength(200)]],
      passwordNew: ['', [Validators.required, Validators.maxLength(200), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      passwordComfirm: ['', [Validators.required, Validators.maxLength(200)]],
    }, {
      validator: this.confirmedValidator('passwordNew', 'passwordComfirm')
    }
    )
  }

  ngOnInit(): void {

  }

  onChangePassword() {
    this._formService.onTrimDataForm(this.formRSData);
    this.isValidate = true;
    if (this.formRSData.valid) {
      this._profileAccountService.changePassword(this.formRSData.value).pipe(
        finalize(() => {
        }),
      ).subscribe(
        data => {
          this._toastr.success('Thay đổi mật khẩu thành công!', 'Thành công', {
            timeOut: 2000
          });
          this._authenticationService.logout();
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
  onResetPassword() {
    this.formRSData.reset();
    this.isValidate = false;
  } 

  get f() {
    return this.formRSData.controls;
  }
}
