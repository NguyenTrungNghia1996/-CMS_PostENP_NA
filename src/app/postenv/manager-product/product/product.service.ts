import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    constructor(
        private _httpClient: HttpClient
    ) {
    }

    addOrEdit(model: any) {
        const formData: FormData = new FormData();

        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                if (name == 'fileData')
                    formData.append(name, model[name].file as Blob);
                else if (name == 'fileDatas') {
                    for (var i = 0; i < model[name].length; i++) {
                        formData.append(name, model[name][i] as Blob);
                    }
                } else if (name == 'paths') {
                    for (var i = 0; i < model[name].length; i++) {
                        formData.append(name, model[name][i]);
                    }
                } else if (['categoryIds', 'brandIds'].includes(name))
                    formData.append(name, JSON.stringify(model[name]));
                else
                    formData.append(name, `${model[name]}`);
            }
        });
        return this._httpClient.post<any>(`/product/add-or-edit`, formData);
    }

    getListProduct(page: any) {
        let params = new HttpParams();
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.pageNumber)
            params = params.append('page', `${page.pageNumber}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        return this._httpClient.get<any>("/product/list", {params});
    }

    getDetailById(id: number) {
        return this._httpClient.get<any>(`/product/detail/${id}`);
    }

    getListCategory() {
        return this._httpClient.get<any>(`/product/category/listitem`);
    }


    getListBrand() {
        return this._httpClient.get<any>(`/product/brand/listitem`);
    }

    deleteById(id: number) {
        return this._httpClient.delete<any>(`/product/delete/${id}`);
    }
}
