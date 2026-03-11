import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {PageModel} from "../../models/models";

@Injectable({
    providedIn: 'root'
})
export class PaymentRequestService {

    constructor(
        private httpClient: HttpClient
    ) {
    }

    getListRequest(page: PageModel) {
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
        if (page.paymentStatus !== undefined && page.paymentStatus !== null)
            params = params.append('paymentStatus', `${page.paymentStatus}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.spam)
            params = params.append('spam', `${page.spam}`);

        return this.httpClient.get<any>(`/package/list-wating-confirm`, {params});
    }

    confirmPayment(id: number) {
        return this.httpClient.get<any>(`/package/confirm-payment-transfer/${id}`);
    }

    onExportFile(page: PageModel) {
        let params = new HttpParams();
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.paymentStatus !== undefined && page.paymentStatus !== null)
            params = params.append('paymentStatus', `${page.paymentStatus}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
            if (page.spam)
            params = params.append('spam', `${page.spam}`);
        return this.httpClient.get<any>("/package/export-list-wating-confirm", { params });
    }
}
