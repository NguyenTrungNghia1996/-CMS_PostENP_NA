import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PublisherModel, PageModel } from '../../models/publisher';

@Injectable({
    providedIn: 'root'
})
export class ManagerPublisherService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    getListBookPublisher(model: PageModel) {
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
        return this._http.get<any>(`/book-publisher/list`, { params });
    }

    addOrEditBookPublisher(model: PublisherModel) {
        const formData: FormData = new FormData();
        if (model.id) {
            formData.append('id', model.id.toString());
        }
        if (model.fileData) {
            formData.append('fileData', model.fileData as Blob);
        }
        if (model.name) {
            formData.append('name', model.name);
        }
        if (model.introduce) {
            formData.append('introduce', model.introduce);
        }
        if (model.address) {
            formData.append('address', model.address);
        }
        if (model.email) {
            formData.append('email', model.email);
        }
        if (model.phone) {
            formData.append('phone', model.phone);
        }
        if (model.image) {
            formData.append('image', model.image);
        }
        if (model.birthday) {
            formData.append('birthday', model.birthday);
        }
        return this._http.post<any>(`/book-publisher/add-or-edit`, formData);
    }

    getDeatilBookPublisher(id: number) {
        return this._http.get<any>(`/book-publisher/detail/${id}`);
    }

    deleteBookPublisher(id: number) {
        return this._http.delete<any>(`/book-publisher/delete/${id}`);
    }
}
