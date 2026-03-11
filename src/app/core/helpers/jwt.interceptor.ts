import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AuthenticationService } from '../service/auth.service';
import { environment } from 'src/environments/environment';
import { tap } from 'rxjs/operators';
import { extractHostname } from './utils';
import { BlockUI, NgBlockUI } from 'ng-block-ui';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
    private lange: string | null;
    @BlockUI() blockUI: NgBlockUI | undefined;

    constructor(private authenticationService: AuthenticationService) {
        this.lange = localStorage.getItem('lang');
    }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        this.blockUI?.start('Đang xử lý...');
        // add authorization header with jwt token if available
        const currentUser = this.authenticationService.currentUser();
        let requestUrl = request.url;
        const requestHostName = extractHostname(requestUrl);
        const isLoggedIn = currentUser && currentUser.jwtToken;
        if (!requestHostName) {
            requestUrl = environment.apiUrl + `/${this.lange}` + request.url;
        }
        const isApiUrl = requestUrl.startsWith(environment.apiUrl);

        if (isLoggedIn && isApiUrl) {
            request = request.clone({
                url: requestUrl,
                setHeaders: {
                    Authorization: `Bearer ${currentUser?.jwtToken}`
                }
            });
        } else {
            request = request.clone({
                url: requestUrl
            });
        }

        return next.handle(request).pipe(tap(evt => {
            if (evt instanceof HttpResponse && evt) {
                this.blockUI?.stop();
            }
        })
        );
    }
}
