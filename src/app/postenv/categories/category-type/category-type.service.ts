import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BookSubjectModel, PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})

export class CategoryTypeService {

  constructor(
    private _httpClient: HttpClient
  ) { }

  getListCategoryType(page: PageModel) {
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

    return this._httpClient.get<any>("/category/list", { params });
  }

  addOrEdit(model: BookSubjectModel) {
    return this._httpClient.post('/category/add-or-edit', model);
  }

  deleteById(id: number) {
    return this._httpClient.delete<any>(`/category/delete/${id}`);
  }
  getDetailById(id: number) {
    return this._httpClient.get<any>(`/category/detail/${id}`);
  }
  getListItemCategoryType() {
    return this._httpClient.get<any>(`/category/listitem`);
  }

  onGetParent(id?: number): Promise<any> {
    return new Promise((resolve, reject) => {
      let params = new HttpParams();
      if (id)
        params = params.append('id', `${id}`);
      return this._httpClient.get<any>("/category/get-parents", { params }).subscribe((response: any) => {
        resolve(response);
      }, reject);
    });
  }

  onUploadFile(file: File) {
    const uploadData = new FormData();
    uploadData.append('fileData', file, file.name);
    return this._httpClient.post<any>("/category/upload-image", uploadData);
  }
}
