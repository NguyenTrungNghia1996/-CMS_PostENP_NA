import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EiditorOfficeModel, PageModel } from '../models/editor-office.model';

@Injectable({
    providedIn: 'root'
})
export class EditorOfficeService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    getListEditorOffice(model: PageModel) {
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
        return this._http.get<any>(`/editorial-office/list`, { params });
    }

    addOrEditEditorOffice(model: any) {
        const formData: FormData = new FormData();

        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                if (['fileData', 'fileDataBanner', 'fileDataEn', 'fileDataBannerEn'].includes(name))
                    formData.append(name, model[name] as Blob);
                else
                    formData.append(name, `${model[name]}`);
            }
        })

        return this._http.post<any>(`/editorial-office/add-or-edit`, formData);
    }

    getDeatilEditorOffice(id: number) {
        return this._http.get<any>(`/editorial-office/detail/${id}`);
    }

    deleteEditorOffice(id: number) {
        return this._http.delete<any>(`/editorial-office/delete/${id}`);
    }

    onUploadFile(file: File): Promise<any> {
        return new Promise((resolve, reject) => {
            const uploadData = new FormData();
            uploadData.append('fileData', file, file.name);
            return this._http.post<any>("/editorial-office/upload-image", uploadData)
                .subscribe((response: any) => {
                    resolve(response);
                }, reject);
        });
    }
}
