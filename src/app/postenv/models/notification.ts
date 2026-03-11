export class NotificationModel {
    id?: number;
    userId?: number;
    title?: string;
    content?: string;
    dateCreate?: string;
    isRead?: boolean;
    image?: string;
    fileData?: any;
    fileName?: string;
    previewUrl?: string | ArrayBuffer;
    link?: string;
    sendTo: any;
    editorialId: Array<[]> = [];
}
