export class PageModel {
    firstItemOnPage: number = 0;
    pageNumber: number = 0;
    page: number = 0;
    pageSize: number = 10;
    totalItemCount: number = 0;
    pageCount: number = 1;
    totalRecords: number = 0;
    keyWord: string = '';
    result?: any = [];
}

export class EiditorOfficeModel {
    id?: number;
    name: string = '';
    introduce: string = '';
    address: string = '';
    email: string = '';
    phone: string = '';
    image: string = '';
    fileData?: any;
    ownerAgency: string = '';
    domain: string = '';
    imageBanner?: any;
    fileDataBanner?: any;
    nameEn: string = '';
    introduceEn: string = '';
    addressEn: string = '';
    imageEn: string = '';
    domainEn: string = '';
    ownerAgencyEn: string = '';
    imageBannerEn: string = '';
    emailEn: string = '';
    phoneEn: string = '';
    fileDataEn: any;
    fileDataBannerEn: any;
    pathVideoEn1: string = '';
    pathVideoEn2: string = '';
    pathVideoEn3: string = '';
    pathVideo1: string = '';
    pathVideo2: string = '';
    pathVideo3: string = '';
    percentReceived?: number;
    percentReceivedOther?: number;
}
