import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RPasswordCustomer } from '../../models/customer.model';
import { PageModel } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class ManagerCustomerService {

  constructor(private _httpClient: HttpClient) { }

  getListBookCustomer(model: PageModel) {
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
    return this._httpClient.get<any>(`/book-order/list-customer`, { params });
  }

  resetPassword(id: number, model: RPasswordCustomer) {
    return this._httpClient.post<any>(`/customer/reset-password/${id}`, model);
  }

  getBookCustomerById(id: number) {
    return this._httpClient.get<any>(`/book-order/detail-by-customer/${id}`);
  }

  onGetBookPaymentByUser(id: number, page: any) {
    let params = new HttpParams();
    if (page.pageNumber) {
        params = params.append('pageNumber', `${page.pageNumber}`);
    }
    if (page.pageSize) {
        params = params.append('pageSize', `${page.pageSize}`);
    }
    if (page.fromDate) {
        params = params.append('fromDate', `${page.fromDate}`);
    }
    if (page.toDate) {
        params = params.append('toDate', `${page.toDate}`);
    }
    if (page.keyWord) {
      params = params.append('keyWord', `${page.keyWord}`);
    }
    return this._httpClient.get<any>(`/book-order/history-customer/${id}`, {params});
  }
}
