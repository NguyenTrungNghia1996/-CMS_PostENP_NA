import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthorModel } from '../../models/author';
import { PageModel } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class AuthorService {

    constructor(
        private httpClient: HttpClient
    ) {
    }

    getListAuthor(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);

        return this.httpClient.get<any>("/author/list", { params });
    }

    addOrEditAuthor(modelAuthor: AuthorModel) {
        return this.httpClient.post<any>("/author/add-or-edit", modelAuthor);
    }
    
    deleteAuthor(id: number) {
        return this.httpClient.delete<any>(`/author/delete/${id}`);
    }

    detailAuthor(id: number) {
        return this.httpClient.get<any>(`/author/detail/${id}`);
    }

    getListItemAuthor() {
        return this.httpClient.get<any>(`/author/listitem`);
    }

}
