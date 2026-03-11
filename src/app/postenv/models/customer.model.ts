export class PageModelCustomer {
    firstItemOnPage: number = 0;
    pageNumber: number = 1;
    pageSize: number = 10;
    totalItemCount: number = 0;
    pageCount: number = 1;
    keyWord: string = '';
    result?: any = [];
    editorialOfficeId: any = null;
    type?: number;
}
export class ModelCustomer {
    id?: number = 0;
    username: string = '';
    password: string = '';
    confirmPassword: string = '';
    fullName: string = '';
    email: string = '';
    phone: string = '';
    image: string = '';
    fileData?: any;
    // packageId: any = [];
    birthDay?: any = '';
    address: string = '';
    packageName: any;
}
export class RPasswordCustomer {
    password: string = '';
    passwordConfirm: string = '';
}