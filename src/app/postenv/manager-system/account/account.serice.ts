import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel, RsUser, UsersModel } from './account.model';

@Injectable({
    providedIn: 'root'
})
export class AccountService {

    constructor(
        private _http: HttpClient,
    ) { }

    getListUser(model: PageModel) {
        let params = new HttpParams();
        model.keyWord = model.keyWord.trim();
        if (model.pageNumber) {
            params = params.append('page', `${model.pageNumber}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._http.get<any>(`/user/list`, { params });
    }
    getListRole() {
        return this._http.get<any>(`/role/listAll`);
    }

    addOrEditUser(model: UsersModel) {
        return this._http.post<any>(`/user/add-or-edit`, model);
    }
    getDetailUser(id: number) {
        return this._http.get<any>(`/user/detail/${id}`);
    }
    resetPasswordUser (model: RsUser) {
        return this._http.post<any>(`/user/reset-password/${model.id}`, model);
    }
    lockUser (id: number) {
        return this._http.delete<any>(`/user/delete/${id}`);
    }
    openUser (id: number) {
        return this._http.get<any>(`/user/unlock/${id}`);
    }
    getListOfficeEditor() {
        return this._http.get<any>(`/editorial-office/listitem`);
    }
    
}
