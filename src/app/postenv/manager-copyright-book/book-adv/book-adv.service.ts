import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class BookAdvService {

  constructor(
    private _httpClient: HttpClient
  ) { }

  onAddOrEdit(model: any) {
    const formData: FormData = new FormData();

    const names = Object.keys(model);
    names.forEach(name => {
      if (model[name]) {
        if (name == 'dataImage')
          formData.append(name, model[name] as Blob);
        else
          formData.append(name, model[name].toString());
      }
    });

    return this._httpClient.post<any>(`/book-advertisement/add-or-edit`, formData);
  }

  onGetList(page: PageModel) {
    let params = new HttpParams();
    page.keyWord = page.keyWord.trim();
    if (page.page)
      params = params.append('page', `${page.page}`);
    if (page.keyWord)
      params = params.append('keyWord', `${page.keyWord}`);
    if (page.pageSize)
      params = params.append('pageSize', `${page.pageSize}`);
    return this._httpClient.get<any>("/book-advertisement/list", { params });
  }

  onGetDetail(id: number) {
    return this._httpClient.get<any>(`/book-advertisement/detail/${id}`);
  }

  onDelete(id: number) {
    return this._httpClient.delete<any>(`/book-advertisement/delete/${id}`);
}
}
