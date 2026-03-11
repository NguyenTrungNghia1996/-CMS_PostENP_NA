import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BookAuthorModel, PageModel } from '../../models/bookAuthor';

@Injectable({
  providedIn: 'root'
})
export class ManagerBookAuthorService {

  constructor(
    private _http: HttpClient,
  ) { }

  getListBookAuthor(model: PageModel) {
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
    return this._http.get<any>(`/book-author/list`, { params });
  }

  addOrEdit(model: BookAuthorModel) {
    const formData: FormData = new FormData();
    if (model.id) {
      formData.append('id', model.id.toString());
    }
    if (model.fullName) {
      formData.append('fullName', model.fullName);
    }
    if (model.phone) {
      formData.append('phone', model.phone);
    }
    if (model.email) {
      formData.append('email', model.email);
    }
    if (model.address) {
      formData.append('address', model.address);
    }
    if (model.imageData) {
      formData.append('fileData', model.imageData as Blob);
    }
    if (model.birthday) {
      formData.append('birthday', model.birthday);
    }
    if (model.image) {
      formData.append('image', model.image);
    }
    return this._http.post<any>(`/book-author/add-or-edit`, formData);
  }

  getDetailBookAuthor(id: number) {
    return this._http.get<any>(`/book-author/detail/${id}`);
  }

  deleteBookAuthor(id: number) {
    return this._http.delete<any>(`/book-author/delete/${id}`);
  }

}
