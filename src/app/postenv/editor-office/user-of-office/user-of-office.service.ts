import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class UserOfOfficeService {

  constructor(
    private _http: HttpClient
  ) { }

  onAddOrEdit(formData: any) {
    return this._http.post<any>(`/user-generate/add-or-edit`, formData.value);
  }

  onGetList(model: PageModel) {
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
    return this._http.get<any>(`/user-generate/list`, { params });
  }

  onGetListAccount(id: number, model: PageModel) {
    let params = new HttpParams();
    params = params.append('id', `${id}`);
    if (model.pageNumber) {
      params = params.append('page', `${model.pageNumber}`);
    }
    if (model.pageSize) {
      params = params.append('pageSize', `${model.pageSize}`);
    }
    if (model.keyWord) {
      params = params.append('keyWord', `${model.keyWord}`);
    }
    return this._http.get<any>(`/user-generate/list-account/${id}`, { params });
  }

  onGetDetail(id: number) {
    return this._http.get<any>(`/user-generate/detail/${id}`);
  }

  onSend(id: number) {
    return this._http.post<any>(`/user-generate/send/${id}`, { id });
  }

  onAgree(id: number) {
    return this._http.post<any>(`/user-generate/agree/${id}`, { id });
  }

  onRefuse(id: number) {
    return this._http.post<any>(`/user-generate/refuse/${id}`, { id });
  }

  onGenerate(id: number) {
    return this._http.post<any>(`/user-generate/generate/${id}`, { id });
  }

  onDelete(id: number) {
    return this._http.delete<any>(`/user-generate/delete/${id}`);
  }

  onExport(id: number) {
    return this._http.get<any>(`/user-generate/export-excel/${id}`);
  }
}
