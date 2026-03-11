import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RPasswordCustomer } from '../../models/customer.model';
import { CustomerService } from '../customer.service';
import { finalize } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-reset-password-customer',
    templateUrl: './reset-password-customer.component.html',
    styleUrls: ['./reset-password-customer.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class ResetPassowrdCustomerComponent implements OnInit {
    @Input() idCustomer: number = -1;
    @Output() onGetListDataCustomer = new EventEmitter<string>();
    public modelFormResetPassword: FormGroup;
    public modelRSPassword: RPasswordCustomer = new RPasswordCustomer();
    public validateFormResetPassword: boolean = false;
    public passwordTextType: boolean = false;
    public passwordTextTypeConfirm: boolean = false;
    @Input() i18n: any;

    constructor(
        private _formBuilder: FormBuilder,
        private customerService: CustomerService,
        private toastr: ToastrService,
        private modalService: NgbModal,
    ) {
        this.modelFormResetPassword = this._formBuilder.group({
            password: [this.modelRSPassword.password, [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/), Validators.maxLength(200),]],
            passwordComfirm: [this.modelRSPassword.passwordConfirm, [Validators.required, Validators.maxLength(200),]],
        }, {
            validator: this.confirmedValidator('password', 'passwordComfirm')
        })
    }

    ngOnInit(): void {
        // console.log('i18n', this.i18n)
    }

    onSubmitRSPassowrd() {
        this.validateFormResetPassword = true;
        if (this.modelFormResetPassword.valid) {
            if (this.idCustomer) {
                this.customerService.resetPassword(this.idCustomer, this.modelRSPassword).pipe(
                    finalize(() => {
                    }),
                ).subscribe(
                    data => {
                        this.toastr.success('Đặt lại mật khẩu thành công', 'Thành công', {
                            timeOut: 2000,
                        });
                        this.onGetListDataCustomer.next();
                        this.modalService.dismissAll('Thành công!')
                    }
                );
            }
        }

    }

    get cf() {
        return this.modelFormResetPassword.controls;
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

    onCloseModal() {
        this.modalService.dismissAll('Thành công!')
    }

}
