export class CopyrightNoticeModel {
    id?: number;
    title?: string;
    description?: string;
    image?: string;
    order?: number;
    categories: number[] = [];
    content?: string;
    listFilePDF: any[] = [];
    imageDataBase64?: ImageDataBase64;
    audioDataBase64: any;
    isNew: boolean = false;
    isMultipleLangage: boolean = false;
}

export class ImageDataBase64 {
    fileData?: string;
    name?: string;
    path?: string;
    type: string = 'image/jpeg';
}

export class PdfDataBase64 {
    id?: number;
    fileData?: string;
    name?: string;
    order: number = 1;
    path?: string;
    type: 'application/pdf' | 'application/x-pdf' | 'application/x-bzpdf' | 'application/x-gzpdf' = 'application/pdf';
}
