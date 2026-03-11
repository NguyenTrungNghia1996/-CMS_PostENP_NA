import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { AuthenticationService } from '../service/auth.service';
import { BlockUI, NgBlockUI } from 'ng-block-ui';
import { ActiveToast, ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    @BlockUI() blockUI: NgBlockUI | undefined;
    toastrMessage: ActiveToast<any> | undefined;
    private toastIsVisible: boolean | undefined;
    constructor(
        private authenticationService: AuthenticationService,
        private _toastr: ToastrService,
        private _router: Router,
    ) {
    }
    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(request).pipe(
            catchError(err => {
                let errorMessage: string = "";
                switch (err.status) {
                    case 0:
                        localStorage.clear();
                        break;
                    case 404:
                        errorMessage = 'Không tìm thấy đường dẫn';
                        this.blockUI?.stop();
                        break;
                    case 500:
                        if (err && err.error && err.error.message == "Tài khoản không hợp lệ") {
                            errorMessage = err.error.message;
                            localStorage.clear();
                            window.location.reload();
                          } else if (err && err.error && err.error.message) 
                            errorMessage = err.error.message;
                          else 
                            errorMessage = "Lỗi máy chủ";
                          break;
                    case 405:
                        errorMessage = 'Không được phép truy cập';
                        this.blockUI?.stop();
                        break;
                    case 501:
                        errorMessage = 'Không được phép thực thi';
                        this.blockUI?.stop();
                        break;
                    case 504:
                        errorMessage = 'Lỗi phản hồi từ phía máy chủ';
                        this.blockUI?.stop();
                        break;
                    case 408:
                        errorMessage = 'Trang web bạn yêu cầu không thể tải xuống trình duyệt web hiện tại';
                        this.blockUI?.stop();
                        break;
                    case 400:
                        errorMessage = `${err.error.message}`;
                        this.blockUI?.stop();
                        break;
                    case 401:
                        errorMessage = "Phiên đăng nhập đã hết hạn, bạn vui lòng đăng nhập lại";
                        this.authenticationService.logout();
                        this._router.navigate(['/auth/login']);
                        this.blockUI?.stop();
                        break;
                    case 409:
                        errorMessage = `${err.error.message}`;
                        this.blockUI?.stop();
                        break;
                    case 403:
                        errorMessage = `${err.error.message}`;
                        window.location.href = '/error-500';
                        this.blockUI?.stop();
                        break;
                    default:
                        errorMessage = err.error.message;
                        break;
                }

                setTimeout(() => {
                    if (errorMessage && !this.toastIsVisible) {
                        this.toastrMessage = this._toastr.error(errorMessage, 'Thông báo', {
                            timeOut: 2000,
                        });
                        this.toastrMessage.onShown.subscribe(() => this.toastIsVisible = true);
                        this.toastrMessage.onHidden.subscribe(() => this.toastIsVisible = false);
                    }
                }, 200);
                // throwError
                const error = errorMessage || err.message || err.error && err.error.message || err.statusText;
                this.blockUI?.stop();
                return throwError(error);
            })
        );
    }
}
