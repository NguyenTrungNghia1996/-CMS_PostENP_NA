import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class ManagerBookCommentRateService {

  constructor(private _httpClient: HttpClient,) { }

  getBookReviewList(model: PageModel) {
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
    return this._httpClient.get<any>(`/book-review/list`, { params });
  }

  getBookReviewDetail(id: number) {
    return this._httpClient.get<any>(`/book-review/detail/${id}`);
  }

  deleteBookReview(id: number) {
    return this._httpClient.delete<any>(`/book-review/delete/${id}`);
  }
}
