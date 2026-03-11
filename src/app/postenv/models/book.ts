export class BookPageModel {
    firstItemOnPage: number = 0;
    pageNumber: number = 0;
    pageSize: number = 10;
    totalItemCount: number = 0;
    pageCount: number = 1;
    keyWord: string = '';
    result?: any = [];
    authorId?: number;
    publisherId?: number;
    categoryId?: number;
}