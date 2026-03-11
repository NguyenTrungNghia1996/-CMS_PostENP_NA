export class PageModel {
    firstItemOnPage: number = 0;
    pageNumber: number = 0;
    pageSize: number = 10;
    totalItemCount: number = 0;
    pageCount: number = 1;
    keyWord: string = '';
    result?: any = [];
}

export class TidingsEditorialModel {
    id?: number;
    name: string = '';
    introduce: string = '';
    image: string = '';
    fileData?: any;
    agencyRelease: string = '';
    domain: string = '';
    imageBanner?: any;
    fileDataBanner?: any;
    nameEn: string = '';
    otherIntroduce: string = '';
    generalIntroduce: string = '';
    itemId: number = 0;
    order: number = 0;
}