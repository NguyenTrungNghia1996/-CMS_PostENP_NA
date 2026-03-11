import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/editor-office.model';
import { TimePackageModel } from '../../models/time-package.model';

@Injectable({
  providedIn: 'root'
})
export class TimePackageService {

  constructor(
    private _http: HttpClient,
  ) { }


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
    return this._http.get<any>(`/time-package/list`, { params });
  }

  onAddOrEdit(model: TimePackageModel) {
    return this._http.post<any>(`/time-package/add-or-edit`, model);
  }

  onGetDetail(id: number) {
    return this._http.get<any>(`/time-package/detail/${id}`);
  }

  onGetListItem() {
    return this._http.get<any>(`/time-package/listitem`);
  }

  onDelete(id: number) {
    return this._http.delete<any>(`/time-package/delete/${id}`);
  }
}
