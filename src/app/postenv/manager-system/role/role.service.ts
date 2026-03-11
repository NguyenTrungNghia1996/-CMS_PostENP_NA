import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel, RoleModel } from './role.model';

@Injectable({
    providedIn: 'root'
})
export class RoleService {

    constructor(
        private httpClient: HttpClient
    ) { }

    onGetPermission() {
        return this.httpClient.get<any>("/menu/all");
    }
    addOrEditRole(model: RoleModel) {
        return this.httpClient.post<any>("/role/create", model);
    }
    getListRole(model: PageModel) {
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
        return this.httpClient.get<any>("/role/list", { params });
    }
    getDetailRole(id: number) {
        return this.httpClient.get<any>(`/role/detail/${id}`);
    }
    updateRole(model: RoleModel) {
        return this.httpClient.put<any>(`/role/update`, model);
    }
    deleteRole(id: number) {
        return this.httpClient.delete<any>(`/role/delete/${id}`);

    }


    getDataProvince() {
        return this.httpClient.get<any>('/province/listitem');
    }
    getDataDistrict(id: any) {
        return this.httpClient.get<any>(`/district/listitem/${id}`);
    }

    getDataWards(id: any) {
        return this.httpClient.get<any>(`/wards/listitem/${id}`);
    }

}


