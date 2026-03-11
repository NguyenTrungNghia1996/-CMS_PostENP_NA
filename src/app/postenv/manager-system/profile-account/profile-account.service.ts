import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ProfileAccountService {

    constructor(
        private _http: HttpClient,
    ) { }

    getDetailUser() {
        return this._http.get<any>(`/user/detail`);
    }
    changeImageUser(file: any) {
        const formData: FormData = new FormData();
        if (file) {
            formData.append('fileData', file);
        }
        return this._http.post<any>(`/user/postfile`, formData);
    }
    changeInfor(userInfo: any) {
        return this._http.post<any>(`/user/add-or-edit`, userInfo);
    }
    changePassword(dataPassword: any) {
        return this._http.put<any>(`/user/changepassword`, dataPassword);
    }
    
}
