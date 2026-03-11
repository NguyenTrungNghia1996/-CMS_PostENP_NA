export class PageModelJournalistProfile {
    page: number = 1;
    pageSize: number = 10;
    result: any = [];
    totalItemCount: number = 0;
    keyWord: string = '';
    firstItemOnPage: number = 0;
}

export class JournalistProfileModel {
    id?: number;
    fullName: string = '';
    phone: string = '';
    email: string = '';
    address: number = 0;
    fileData: any;
    image: string = '';
    birthDay: any;
    description: string = '';
}
