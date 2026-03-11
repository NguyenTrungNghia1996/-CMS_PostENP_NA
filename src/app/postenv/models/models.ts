import {SortDirection} from "src/app/shared/advanced-table/sortable.directive";

export class PageModel {
    page: number = 1;
    pageNumber: number = 1;
    pageSize: number = 10;
    keyWord: string = "";
    sortColumn?: string;
    sortDirection?: SortDirection;  
    totalRecords: number = 0;
    firstItemOnPage: number = 1;
    totalItemCount: number = 0;
    result: any = [];
    editorialOfficeId: any = null;
    fromDate: string = '';
    toDate: string = '';
    type: number = 0;
    isOnepay: boolean = false;
    transfer: boolean = false;
    paymentStatus?: number;
    spam: boolean = false;
    pageCount: any;
    status: any;
    schoolId: any = null;
    accountType: any = null;
    isDelete: boolean = false;
    phbctw: boolean = false;
}

export class PermissionModel {
    id?: number;
    menuId?: number;
    name?: string;
    path?: string;
    classAction?: string;

    constructor(id: number, menuId: number, name: string, path: string) {
        this.id = id;
        this.menuId = menuId;
        this.name = name;
        this.path = path;
    }
}

export class MenuModel {
    id?: number;
    key?: string;
    label?: string;
    icon?: string;
    isTitle?: boolean = false;
    parentKey?: string;
    order?: number;
    link?: string;
    children?: MenuModel[]
    permissions: PermissionModel[] = []
}

export class CategoryTypeModel {
    id: number = 0;
    name?: string = '';
    description?: string = '';
    order?: number;
    parentId?: number;
}

export class BookSubjectModel {
    id: number = 0;
    name?: string = '';
    description?: string = '';
}

export class PackageModel {
    id: number = 0;
    name?: string;
    price?: number;
    description?: string;
    type?: number;
    duration?: number;
    image?: string;
    fileData?: any;
    content?: string;
    promotionPrice?: number;
    isTrial: boolean = false;
    isHot?: boolean;
    authorIds: Array<[]> = [];
    categoriesIds: Array<[]> = [];
    eventIds: Array<[]> = [];
    editorialIds: Array<[]> = [];
    hasAccountTrial: boolean = false;
    accountOfCardId?: number;
    order?: number;
}

export class BookModel {
    id: number = 0;
    publisherId?: number;
    categoryIds?: any;
    name?: string;
    authorIds: any;
    description?: string;
    price?: number;
    promotionPrice?: number;
    order?: number;
    image?: string;
    isHot?: boolean;
    fileData?: any;
}

export class SettingModel {
    id?: number;
    image?: string;
    imagePreview?: string;
    key: string = "";
    value: SettingValue[] = [];
    type?: string;
    title?: string;
    fileData?: File;
}

export class SettingValue {
    text?: string;
    value?: string;
    module?: string;
    type?: string;
}

export class GenerateKeyModel {
    timePackage: number = 0;
    amount: number = 0;
    type: boolean = false;
}
