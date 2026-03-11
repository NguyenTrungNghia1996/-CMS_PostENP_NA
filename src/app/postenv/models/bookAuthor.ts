export class BookAuthorModel {
    id?: number;
    fullName: string = '';
    phone: string = '';
    email: string = '';
    address: string = '';
    birthday: string = '';
    image: string = '';
    fileData?: any;
    imageData?: any;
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