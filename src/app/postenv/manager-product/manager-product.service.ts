import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {ProductCategoryModel} from "../models/product";
import {PageModel} from "../models/models";

@Injectable({
    providedIn: 'root'
})
export class ManagerProductService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    addOrEdit(model: any) {
        const formData: FormData = new FormData();

        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                if (name == 'fileData')
                    formData.append(name, model[name].file as Blob);
                else
                    formData.append(name, `${model[name]}`);
            }
        });

        return this._http.post<any>(`/product/category/add-or-edit`, formData);
    }

    getListProductCategory(model: PageModel) {
        let params = new HttpParams();
        if (model.page) {
            params = params.append('page', `${model.page}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._http.get<any>(`/product/category/list`, {params});
    }

    getDetailById(id: number) {
        return this._http.get<any>(`/product/category/detail/${id}`);
    }

    deleteById(id: number) {
        return this._http.delete<any>(`/product/category/delete/${id}`);
    }
}
