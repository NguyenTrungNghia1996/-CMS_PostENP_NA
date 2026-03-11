export class PageModelCategory {
    page: number = 1;
    pageSize: number = 10;
    result: any = [];
    totalItemCount: number = 0;
    keyWord: string = '';
    firstItemOnPage: number = 0;
}

export class CategoryModel {
    id?: number;
    name: string = '';
    description: string = '';
}

