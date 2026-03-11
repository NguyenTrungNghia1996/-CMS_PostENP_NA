
export class PageModel {
    firstItemOnPage: number = 0;
    pageNumber: number = 0;
    pageSize: number = 10;
    totalItemCount: number = 0;
    pageCount: number = 1;
    keyWord: string = '';
    result?: any = [];
}

export class UsersModel {
    id?: number = 0;
    username: string = '';
    password: string = '';
    confirmPassword: string = '';
    fullName: string = '';
    email: string = '';
    phone: string = '';
    image: string = '';
    roles: any = [];
    birthDay?: any = '';
    editorialOfficeId: number | undefined;
    editorialOfficeName: string = '';
}
export class RsUser {
    id?: number = 0;
    password: string = '';
    cfPassword: string = '';
}