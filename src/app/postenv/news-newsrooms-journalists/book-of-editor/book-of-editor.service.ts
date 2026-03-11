import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class BookOfEditorService {

  constructor(
    private _httpClient: HttpClient
  ) {

  }

  getJournaListitem() {
    return this._httpClient.get<any>('/jounarlist/listitem');
  }

  getPublishCompanyListitem() {
    return this._httpClient.get<any>('/tidings-publish-company/listitem');
  }

  getBooks(page: PageModel) {
    let params = new HttpParams();
    if (page.page)
      params = params.append('page', `${page.pageNumber}`);
    if (page.keyWord)
      params = params.append('keyWord', `${page.keyWord}`);
    if (page.pageSize)
      params = params.append('pageSize', `${page.pageSize}`);

    return this._httpClient.get<any>(`/tidings-list-book/list`, { params });
  }

  addOrEdit(model: any) {
    return this._httpClient.post<any>(`/tidings-list-book/add-or-edit`, model);
  }

  getDetail(id: number) {
    return this._httpClient.get<any>(`/tidings-list-book/detail/${id}`);
  }

  getLstCategory() {
    return this._httpClient.get<any>(`/tidings-category/listitem`);
  }

  deleteBook(id: number) {
    return this._httpClient.delete<any>('/tidings-list-book/delete/' + id);
  }

  setIsHot(id: number, status: any) {
    let params = new HttpParams();
    if (status)
      params = params.append('status', `${status}`);

    return this._httpClient.get<any>(`/tidings-list-book/set-hot/${id}`, {params});
  }
}
