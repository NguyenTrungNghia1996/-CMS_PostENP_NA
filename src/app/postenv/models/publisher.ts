export class PublisherModel {
    id?: number;
    name: string = '';
    introduce: string = '';
    address: string = '';
    email: string = '';
    phone: string = '';
    image: string = '';
    fileData?: any;
    birthday: string = '';
}

export class PageModel {
    firstItemOnPage: number = 0;
    pageNumber: number = 0;
    pageSize: number = 10;
    totalItemCount: number = 0;
    pageCount: number = 1;
    keyWord: string = '';
    result?: any = [];
}