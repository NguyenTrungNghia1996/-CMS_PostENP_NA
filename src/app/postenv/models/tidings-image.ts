export class TidingsImageModel {
    id?: number;
    title: string = '';
    summary: string = '';
    thumbnail?: any;
    categoryIds?: number;
    journalistIds?: number;
    fileDataThumbnail?: any;
    imageDetailDatas?: any;
    imageDetails?: any;
}

export class PageModel {
    firstItemOnPage: number = 0;
    pageNumber: number = 0;
    page: number = 0;
    pageSize: number = 10;
    totalItemCount: number = 0;
    pageCount: number = 1;
    keyWord: string = '';
    result?: any = [];
}