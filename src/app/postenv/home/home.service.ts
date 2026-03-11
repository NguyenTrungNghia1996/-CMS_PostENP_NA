import { HttpClient, HttpParams } from '@angular/common/http';
import { DebugElement, Injectable } from '@angular/core';
import { EiditorOfficeModel, PageModel } from '../models/editor-office.model';

@Injectable({
    providedIn: 'root'
})
export class HomeService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    getStatisticsSystem() {
        return this._http.get<any>(`/home/statistics-system`);
    }

    getNumberStatusPackage(model: any) {
        let params = new HttpParams();
        if (model.fromDate)
            params = params.append('fromDate', `${model.fromDate}`);
        if (model.toDate)
            params = params.append('toDate', `${model.toDate}`);
        return this._http.get<any>(`/home/number-status-package`, { params });
    }

    getNumberUserRegisterService() {
        return this._http.get<any>(`/home/number-user-register-service`);
    }

    getNumberUserUsingPackage(model: any, timeSearch: any) {
        let params = new HttpParams();
        if (model.pageNumber)
            params = params.append('page', `${model.pageNumber}`);
        if (model.pageSize)
            params = params.append('pageSize', `${model.pageSize}`);
        if (timeSearch.fromDate)
            params = params.append('fromDate', `${timeSearch.fromDate}`);
        if (timeSearch.toDate)
            params = params.append('toDate', `${timeSearch.toDate}`);
        return this._http.get<any>(`/home/number-user-using-package`, { params });
    }

}
