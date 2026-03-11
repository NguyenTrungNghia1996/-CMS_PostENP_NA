import { Component,  Input, OnInit, ViewEncapsulation } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { ToastrService } from "ngx-toastr";
import { ManagerCustomerService } from "../manager-customer.service";

@Component({
  selector: "app-reset-password-book-customer",
  templateUrl: "./reset-password-book-customer.component.html",
  styleUrls: ["./reset-password-book-customer.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ResetPasswordBookCustomerComponent implements OnInit {
  @Input() idCustomer: number = -1;
  public modelFormResetPassword: FormGroup;
  public submitted: boolean = false;
  public passwordTextType: boolean = false;
  public passwordTextTypeConfirm: boolean = false;

  constructor(
    private _formBuilder: FormBuilder,
    private _bookCustomerService: ManagerCustomerService,
    private _toastr: ToastrService,
    private _modalService: NgbModal
  ) {
    this.modelFormResetPassword = this._formBuilder.group(
      {
        password: [
          null,
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
            ),
            Validators.maxLength(200),
          ],
        ],
        passwordComfirm: [null, [Validators.required, Validators.maxLength(200)]],
      },
      {
        validator: this.confirmedValidator("password", "passwordComfirm"),
      }
    );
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

  onSubmitRSPassowrd() {
    this.submitted = true;
    if (this.modelFormResetPassword.valid && this.idCustomer) {
      this._bookCustomerService.resetPassword(this.idCustomer, this.modelFormResetPassword.value)
      .subscribe(
          data => {
              this._toastr.success('Đặt lại mật khẩu thành công', 'Thành công', {
                  timeOut: 2000,
              });
              this._modalService.dismissAll();
          }
      );
    }
  }

  get cf() {
    return this.modelFormResetPassword.controls;
  }

  onCloseModal() {
    this._modalService.dismissAll('Thành công!')
  }

  ngOnInit(): void {}
}
