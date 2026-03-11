import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModelCustomer, RPasswordCustomer } from '../models/customer.model';

@Injectable({
    providedIn: 'root'
})
export class CustomerService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    getListCustomer(model: PageModelCustomer) {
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
        if (model.editorialOfficeId)
            params = params.append('editorialOfficeId', `${model.editorialOfficeId}`);
        if (model.type)
            params = params.append('type', `${model.type}`);
        return this._http.get<any>(`/customer/list`, { params });
    }

    lockCustomer(id: number) {
        return this._http.delete<any>(`/customer/delete/${id}`);
    }

    openLockCustomer(id: number) {
        return this._http.get<any>(`/customer/unlock/${id}`);
    }

    detailCustomer(id: number) {
        return this._http.get<any>(`/customer/detail/${id}`);
    }

    resetPassword(id: number, model: RPasswordCustomer) {
        return this._http.post<any>(`/customer/reset-password/${id}`, model);
    }

    onGetPackagePaymentByUser(id: number, page: any) {
        let params = new HttpParams();
        if (page.page) {
            params = params.append('page', `${page.page}`);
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
        return this._http.get<any>(`/customer/package-by-user/${id}`, { params });
    }

    onGetNewspaperPaymentByUser(id: number, page: any) {
        let params = new HttpParams();
        if (page.page) {
            params = params.append('page', `${page.page}`);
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
        return this._http.get<any>(`/customer/newspaper-by-user/${id}`, { params });
    }

    onExportFile(model: PageModelCustomer) {
        let params = new HttpParams();
        model.keyWord = model.keyWord.trim();
        if (model.keyWord)
            params = params.append('keyWord', `${model.keyWord}`);
        if (model.editorialOfficeId)
            params = params.append('editorialOfficeId', `${model.editorialOfficeId}`);
        if (model.type)
            params = params.append('type', `${model.type}`);
        return this._http.post<any>(`/customer/export-file`, {}, { params });
    }
}
