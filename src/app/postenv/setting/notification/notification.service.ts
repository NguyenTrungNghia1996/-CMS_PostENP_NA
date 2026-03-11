import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {NotificationModel} from "../../models/notification";
import {PageModel} from "../../models/models";

@Injectable({
    providedIn: 'root'
})
export class NotificationService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    addOrEdit(model: NotificationModel) {
        const formData: FormData = new FormData();
        if (model.id) {
            formData.append('id', model.id.toString());
        }
        if (model.fileData) {
            formData.append('fileData', model.fileData as Blob);
        }
        if (model.image) {
            formData.append('image', model.image);
        }
        formData.append('title', `${model.title}`);
        if (model.link) {
            formData.append('link', `${model.link}`);
        }
        if (model.content) {
            formData.append('content', `${model.content}`);
        }
        if (model.sendTo) {
            formData.append('sendTo', `${model.sendTo}`);
        }
        if (model.editorialId) {
            formData.append('editorialIds', JSON.stringify(model.editorialId));
        }
        return this._http.post<any>(`/notification/add-or-edit`, formData);
    }

    getListNotification(model: PageModel) {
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
        return this._http.get<any>(`/notification/list`, {params});
    }

    getDetailById(id: number) {
        return this._http.get<any>(`/notification/detail/${id}`);
    }

    deleteById(id: number) {
        return this._http.delete<any>(`/notification/delete/${id}`);
    }

    getListNewNotification(model: PageModel) {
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
        return this._http.get<any>(`/notification/listnew`, {params});
    }

    getListOfficeEditor() {
        return this._http.get<any>(`/editorial-office/listitem`);
    }

    saveTokenFireBase(currentToken: any) {
        return this._http.post<any>(`/user/save-token-firebase`, {tokenNew: currentToken});
    }
}
