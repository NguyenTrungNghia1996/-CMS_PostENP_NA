import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from "@angular/common/http";
import { ProductCategoryModel } from "../models/product";
import { PageModel } from "../models/models";

@Injectable({
    providedIn: 'root'
})
export class ManagermentSchoolService {

    constructor(
        private _http: HttpClient,
    ) {
    }


    getDetailById(id: number) {
        return this._http.get<any>(`/product/category/detail/${id}`);
    }

    deleteById(id: number) {
        return this._http.delete<any>(`/product/category/delete/${id}`);
    }

    getDataProvince() {
        return this._http.get<any>('/province/listitem');
    }
    getDataDistrict(id: any) {
        return this._http.get<any>(`/district/listitem/${id}`);
    }

    getDataWards(id: any) {
        return this._http.get<any>(`/wards/listitem/${id}`);
    }

    getLstSchool(model: any) {
        let params = new HttpParams();
        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                params = params.append(name, `${model[name]}`)
            }
        });
        return this._http.get<any>(`/school/list`, { params });
    }

    addOrEditSchool(model: any) {
        return this._http.post<any>("/school/add-or-edit", model);
    }

    getDetailSchoolById(id: number) {
        return this._http.get<any>(`/school/detail/${id}`);
    }

    deleteSchoolById(id: number) {
        return this._http.delete<any>(`/school/delete/${id}`);
    }

}
