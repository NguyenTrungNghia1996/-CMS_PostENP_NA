import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class ManagerNewsService {

  constructor(
    private _httpClient: HttpClient,
  ) { }

  getListBookNews(model: PageModel) {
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
    return this._httpClient.get<any>(`/book-news/list`, { params });
  }
}
