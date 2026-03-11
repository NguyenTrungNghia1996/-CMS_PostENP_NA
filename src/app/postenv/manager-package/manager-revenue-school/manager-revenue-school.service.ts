import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class ManagerRevenueSchoolService {

    constructor(
        private _httpClient: HttpClient
    ) {
    }

    getListRevenueSchool(page: any) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        const names = Object.keys(page);
        names.forEach((x: any) => {
            if (page[x]) {
                params = params.append(x, `${page[x]}`)
            }
        })
        return this._httpClient.get<any>("/revenue/list-school", { params });
    }

    onGetExportFile(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.editorialOfficeId)
            params = params.append('editorialId', `${page.editorialOfficeId}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.type)
            params = params.append('type', `${page.type}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        return this._httpClient.get<any>(`/revenue/export-package`, { params });
    }

    getQueryDRInfo(id: number) {
        return this._httpClient.get<any>(`/revenue/querydr-info/${id}`);
    }

    confirmPayment(id: number) {
        return this._httpClient.get<any>(`/package/confirm-payment-transfer/${id}`);
    }

    UploadFileRevenue(model: any) {
        const request: FormData = new FormData();

        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                if (name == 'fileData')
                    request.append(name, model[name] as Blob);
                else
                    request.append(name, `${model[name]}`);
            }
        })

        return this._httpClient.post<any>(`/revenue/file-revenue`, request);
    }

    ExportFileUpload(models: any) {
        return this._httpClient.post<any>(`/revenue/export-file-upload`, models);
    }

    getDataSchool(model: any) {
        let params = new HttpParams();
        const names = Object.keys(model);
        names.forEach((x: any) => {
            if (model[x]) {
                params = params.append(x, `${model[x]}`)
            }
        })
        return this._httpClient.get<any>(`/school/listitem`, { params });
    }

    getProvince() {
        return this._httpClient.get<any>(`/province/listitem`);
    }

    getDistrict(id: number) {
        return this._httpClient.get<any>(`/district/listitem/${id}`);
    }

    getWard(id: number) {
        return this._httpClient.get<any>(`/wards/listitem/${id}`);
    }

    getDetailCustomer(id: number) {
        return this._httpClient.get<any>(`/customer/detail/${id}`);
    }
}
