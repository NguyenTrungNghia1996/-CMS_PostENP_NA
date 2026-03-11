import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {PageModel} from "../../models/models";

@Injectable({
    providedIn: 'root'
})
export class ProductOrderService {

    constructor(
        private _httpClient: HttpClient
    ) {
    }

    getListOrderBook(page: any) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.status !== undefined && page.status !== null)
            params = params.append('status', `${page.status}`);
        return this._httpClient.get<any>(`/product-order/list`, {params});
    }

    confirmOrder(id: any, status: any) {
        return this._httpClient.get<any>(`/product-order/set-status/${id}?status=${status}`);
    }

    onGetExportFile(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.status)
            params = params.append('status', `${page.status}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);

        return this._httpClient.get<any>(`/product-order/export-excel`, {params});
    }
}
