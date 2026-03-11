import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class ManagerRevenueService {

    constructor(
        private _httpClient: HttpClient
    ) {
    }

    getListRevenue(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.type)
            params = params.append('type', `${page.type}`);
        if (page.editorialOfficeId)
            params = params.append('editorialId', `${page.editorialOfficeId}`);
        if (page.type)
            params = params.append('type', `${page.type}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.isDelete)
            params = params.append('isDelete', `${page.isDelete}`);

        return this._httpClient.get<any>("/revenue/list", { params });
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
        if (page.isDelete)
            params = params.append('isDelete', `${page.isDelete}`);
        params = params.append('phbctw', `${page.phbctw}`);


        return this._httpClient.get<any>(`/revenue/export-package`, { params });
    }

    onGetExportFileMB04(page: PageModel) {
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
        if (page.isDelete)
            params = params.append('isDelete', `${page.isDelete}`);

        return this._httpClient.get<any>(`/revenue/export-package-mb04`, { params });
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
}
