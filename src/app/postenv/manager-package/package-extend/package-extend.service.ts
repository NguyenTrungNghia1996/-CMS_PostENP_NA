import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class PackageExtendService {

  constructor(
    private readonly _httpClient: HttpClient
  ) { }

  getList(model: PageModel) {
    let params = new HttpParams();
    model.keyWord = model.keyWord.trim();
    if (model.pageNumber) params = params.append('pageNumber', `${model.pageNumber}`);
    if (model.keyWord) params = params.append('keyWord', `${model.keyWord}`);
    if (model.pageSize) params = params.append('pageSize', `${model.pageSize}`);

    return this._httpClient.get<any>(`/package-extend/list`, { params });
  }

  addOrEdit(model: any) {
    return this._httpClient.post<any>(`/package-extend/add-or-edit`, model);
  }

  detail(id: number) {
    return this._httpClient.get<any>(`/package-extend/detail/${id}`);
  }

  delete(id: number) {
    return this._httpClient.delete<any>(`/package-extend/delete/${id}`);
  }
}
