import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MenuModel, PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class PermissionService {

  constructor(
    private httpClient: HttpClient
  ) { }

  onGetPermission(page: PageModel) {
    let params = new HttpParams();
    page.keyWord = page.keyWord.trim();
    if (page.page)
      params = params.append('page', `${page.page}`);
    if (page.keyWord)
      params = params.append('keyWord', `${page.keyWord}`);
    if (page.pageSize)
      params = params.append('pageSize', `${page.pageSize}`);
    if (page.sortColumn)
      params = params.append('sortColumn', `${page.sortColumn}`);
    if (page.sortDirection)
      params = params.append('sortDirection', `${page.sortDirection}`);

    return this.httpClient.get<any>("/menu/list", { params });
  }

  onGetParent(id?: number): Promise<any> {
    return new Promise((resolve, reject) => {
      let params = new HttpParams();
      if (id)
        params = params.append('id', `${id}`);
      return this.httpClient.get<any>("/menu/get-parents").subscribe((response: any) => {
        resolve(response);
      }, reject);
    });
  }

  onCreateOrEdit(dataModel: MenuModel) {
    return this.httpClient.post("/menu/add-or-edit", dataModel);
  }

  onGetDetail(id: number) {
    return this.httpClient.get<any>(`/menu/detail/${id}`);
  }

  onDelete(id: number) {
    return this.httpClient.delete<any>(`/menu/delete/${id}`);
  }
}
