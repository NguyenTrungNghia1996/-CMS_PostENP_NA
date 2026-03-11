import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class ManagerBookService {
  constructor(
    private _httpClient: HttpClient,
  ) { }

  setHot(id: number, status: boolean) {
    return this._httpClient.post<any>(`/book/set-hot?id=${id}&status=${status}`, {});
  }

  setNew(id: number, status: boolean) {
    return this._httpClient.post<any>(`/book/set-new?id=${id}&status=${status}`, {});
  }

  getBookListReviewById(id: number, model: PageModel) {
    let params = new HttpParams();
    if (model.pageNumber) {
      params = params.append('pageNumber', `${model.pageNumber}`);
    }
    if (model.pageSize) {
        params = params.append('pageSize', `${model.pageSize}`);
    }

    return this._httpClient.get<any>(`/book/list-review/${id}`, {params});
  }

  deleteBookReview(id: number) {
    return this._httpClient.delete<any>(`/book-review/delete/${id}`);
  }
}
