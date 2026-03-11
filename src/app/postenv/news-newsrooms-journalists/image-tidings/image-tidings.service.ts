import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TidingsImageModel } from '../../models/tidings-image';

@Injectable({
  providedIn: 'root'
})
export class ImageTidingsService {

  constructor(
    private _httpClient: HttpClient
  ) { }

  getListImageTidings(model: any) {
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
    return this._httpClient.get<any>(`/tidings-image/list`, {params});
  }

  addOrEdit(model: TidingsImageModel) {
    const formData: FormData = new FormData();

    if (model.id) {
      formData.append('id', model.id.toString());
    }
    if (model.title) {
      formData.append('title', model.title);
    }
    if (model.summary) {
      formData.append('summary', model.summary);
    }
    if (model.thumbnail) {
      formData.append('thumbnail', model.thumbnail as Blob);
    }
    if (model.categoryIds) {
      formData.append('categoryIds', model.categoryIds.toString());
    }
    if (model.journalistIds) {
      formData.append('journalistIds', model.journalistIds.toString());
    }
    if (model.fileDataThumbnail) {
      formData.append('fileDataThumbnail', model.fileDataThumbnail as Blob);
    }
    if (model.imageDetailDatas) {
      formData.append('imageDetailDatas', model.imageDetailDatas as Blob);
    }
    if (model.imageDetails) {
      formData.append('imageDetails', model.imageDetails as Blob);
    }

    return this._httpClient.post<any>(`/tidings-image/add-or-edit`, formData);
  }

  getDetailImageTidings(id: number) {
    return this._httpClient.get<any>(`/tidings-image/detail/${id}`);
  }

  deleteImageTidings(id: number) {
    return this._httpClient.delete<any>(`/tidings-image/delete/${id}`);
  }

  getListItemImageTidings() {
    return this._httpClient.get<any>(`/tidings-image/listitem`);
  }
}
