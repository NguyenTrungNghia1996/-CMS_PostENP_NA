import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CateforiesService {

  constructor(
    private readonly _httpClient: HttpClient
  ) { }

  GetParents(id?: number) {
    let params = new HttpParams();
    if (id) {
      params = params.append('id', `${id}`);
    }
    return this._httpClient.get<any>(`/product/category/parents`, { params });
  }
}
