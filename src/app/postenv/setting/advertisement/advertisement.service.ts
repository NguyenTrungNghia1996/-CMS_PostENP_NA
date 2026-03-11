import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ModelAds } from '../../models/ads';
import { PageModel } from '../../models/models';
import { NotificationModel } from '../../models/notification';

@Injectable({
    providedIn: 'root'
})
export class AdvertisementService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    getListAds(model: PageModel) {
        let params = new HttpParams();
        model.keyWord = model.keyWord.trim();
        if (model.page) {
            params = params.append('page', `${model.page}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._http.get<any>(`/advertisement/list`, { params });
    }
    addOrEditAdvertisement(model: ModelAds) {
        const formData: FormData = new FormData();
        if (model.id) {
            formData.append('id', model.id.toString());
        }
        if (model.fileData) {
            formData.append('fileData', model.fileData as Blob);
        }
        if (model.title) {
            formData.append('title', model.title);
        }
        if (model.description) {
            formData.append('description', model.description);
        }
        if (model.link) {
            formData.append('link', model.link);
        }
        if (model.locationShow) {
            formData.append('locationShow', model.locationShow);
        }
        if (model.image) {
            formData.append('image', model.image);
        }
        if (model.typeLink) {
            formData.append('typeLink', model.typeLink);
        }
        if (model.width) {
            formData.append('width', model.width);
        }
        if (model.height) {
            formData.append('height', model.height);
        }
        if (model.active) {
            formData.append('active', model.active.toString());
        }
        if (model.order) {
            formData.append('order', model.order);
        }
        return this._http.post<any>(`/advertisement/add-or-edit`, formData);
    }

    getDetailAdvertisement(id: number) {
        return this._http.get<any>(`/advertisement/detail/${id}`);
    }
    deleteAdvertisement(id: number) {
        return this._http.delete<any>(`/advertisement/delete/${id}`);
    }

}
