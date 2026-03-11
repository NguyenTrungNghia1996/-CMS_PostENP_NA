import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EventModel } from '../../models/event';
import { PageModel } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class EventsService {

    constructor(
        private httpClient: HttpClient
    ) {
    }

    getListEvent(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        return this.httpClient.get<any>("/event/list", { params });
    }

    addOrEditEvent(modelEvent: EventModel) {
        return this.httpClient.post<any>("/event/add-or-edit", modelEvent);
    }
    deleteEvent(id: number) {
        return this.httpClient.delete<any>(`/event/delete/${id}`);
    }
    detailEvent(id: number) {
        return this.httpClient.get<any>(`/event/detail/${id}`);
    }
    getListItem() {
        return this.httpClient.get<any>(`/event/listitem`);
    }

}
