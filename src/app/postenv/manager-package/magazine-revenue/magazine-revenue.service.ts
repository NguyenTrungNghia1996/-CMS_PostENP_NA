import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class MagazineRevenueService {

    constructor(
        private httpClient: HttpClient
    ) {
    }

    getListReveneManazine(page: PageModel) {
        let params = new HttpParams();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.editorialOfficeId)
            params = params.append('editorialId', `${page.editorialOfficeId}`);

        return this.httpClient.get<any>("/revenue/list-news", { params });
    }

    onExportFile(page: PageModel) {
        let params = new HttpParams();
        if (page.editorialOfficeId)
            params = params.append('editorialId', `${page.editorialOfficeId}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        return this.httpClient.get<any>("/revenue/export-news", { params });
    }
}

