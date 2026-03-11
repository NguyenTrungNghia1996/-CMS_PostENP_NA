export class PageModelNews {
    page: number = 1;
    pageSize: number = 10;
    result: any = [];
    totalItemCount: number = 0;
    keyWord: string = '';
    firstItemOnPage: number = 0;
}

export class NewsModel {
    id?: number;
    title: string = '';
    description: string = '';
    image: string = '';
    content: string = '';
    categoriesIds: any = [];
    fileData: any;
    isActive: boolean = false;
    isHot: boolean = false;
}

export enum ENUM_SENT_STATUS {
    // Phóng viên
    PV_CHUA_GUI = 0,
    PV_DA_GUI = 1,
    // Biên tập viên
    BTV_DA_DUYET = 2,
    BTV_DA_GUI = 3,
    BTV_TRA_LAI = 4,
    // Thư ký
    THU_KY_DA_DUYET = 5,
    THU_KY_DA_GUI = 6,
    THU_KY_TRA_LAI = 7,
    // Tổng biên tập
    DA_XUAT_BAN = 8,
    NGUNG_XUAT_BAN = 9,
}