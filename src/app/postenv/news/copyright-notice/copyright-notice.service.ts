import { HttpClient, HttpEventType, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CopyrightNoticeModel } from '../../models/newsModels';
import { PageModel } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class CopyrightNoticeService {
    public baseUrl = environment.apiUrl;

    constructor(
        private _httpClient: HttpClient
    ) {
    }

    onGetData(model: PageModel) {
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
        if (model.editorialOfficeId) {
            params = params.append('editorialOfficeId', `${model.editorialOfficeId}`);
        }
        return this._httpClient.get<any>("/newspaper/list", { params });
    }

    onGetDetail(id: number): Promise<any> {
        return new Promise((resolve, reject) => {
            return this._httpClient.get<any>(`/newspaper/detail/${id}`)
                .subscribe((response: any) => {
                    resolve(response);
                }, reject);
        });
    }

    onGetCategories() {
        return this._httpClient.get<any>("/category/listitem");
    }

    onUploadFile(file: File): Promise<any> {
        return new Promise((resolve, reject) => {
            const uploadData = new FormData();
            uploadData.append('fileData', file, file.name);
            return this._httpClient.post<any>("/newspaper/upload-image", uploadData)
                .subscribe((response: any) => {
                    resolve(response);
                }, reject);
        });
    }

    onCreateOrEdit(model: any) {
        return this._httpClient.post<any>(`/newspaper/add-or-edit`, model);
    }

    deleteNewsPaper(id: number) {
        return this._httpClient.delete<any>(`/newspaper/delete/${id}`);
    }

    getListItem() {
        return this._httpClient.get<any>(`/newspaper/listitem`);
    }

    uploadFile = (file: any) => {
        const formData = new FormData();
        formData.append('file', file, file.name);
        return this._httpClient.post('/newspaper/upload-pdf', formData, { reportProgress: true, observe: 'events' });
    }

    changeIsNew(id: any, isnew: boolean) {
        let params = new HttpParams();
        params = params.append('id', `${id}`);
        params = params.append('isNew', `${isnew}`);
        return this._httpClient.post<any>(`/newspaper/change-is-new/${id}`, {}, { params });
    }
}
