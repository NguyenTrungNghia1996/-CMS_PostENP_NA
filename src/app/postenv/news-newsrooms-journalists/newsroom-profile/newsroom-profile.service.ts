import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel, TidingsEditorialModel } from '../../models/tidings-editorial';

@Injectable({
    providedIn: 'root'
})
export class TidingsEditorialService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    getListTidingsEditorial(model: PageModel) {
        let params = new HttpParams();
        if (model.pageNumber) {
            params = params.append('page', `${model.pageNumber}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._http.get<any>(`/tidings-editorial/list`, { params });
    }

    addOrEditTidingsEditorial(model: TidingsEditorialModel) {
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
        if (model.otherIntroduce) {
            formData.append('otherIntroduce', model.otherIntroduce);
        }
        if (model.generalIntroduce) {
            formData.append('generalIntroduce', model.generalIntroduce);
        }
        if (model.image) {
            formData.append('image', model.image);
        }
        if (model.domain) {
            formData.append('domain', model.domain);
        }
        if (model.fileDataBanner) {
            formData.append('fileDataBanner', model.fileDataBanner as Blob);
        }
        if (model.imageBanner) {
            formData.append('imageBanner', model.imageBanner);
        }
        if (model.agencyRelease) {
            formData.append('agencyRelease', model.agencyRelease);
        }
        if (model.itemId) {
            formData.append('itemId', `${model.itemId}`);
        }
        if (model.order) {
            formData.append('order', `${model.order}`);
        }
        return this._http.post<any>(`/tidings-editorial/add-or-edit`, formData);
    }

    getDeatilTidingsEditorial(id: number) {
        return this._http.get<any>(`/tidings-editorial/detail/${id}`);
    }

    deleteTidingsEditorial(id: number) {
        return this._http.delete<any>(`/tidings-editorial/delete/${id}`);
    }

    onUploadFile(file: File): Promise<any> {
        return new Promise((resolve, reject) => {
            const uploadData = new FormData();
            uploadData.append('fileData', file, file.name);
            return this._http.post<any>("/tidings-editorial/upload-image", uploadData)
                .subscribe((response: any) => {
                    resolve(response);
                }, reject);
        });
    }

    getListCategoryItems() {
        return this._http.get<any>(`/tidings-category-editorial-office/listitem`);
    }


}
