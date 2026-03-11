import { Component, EventEmitter, OnInit, Output, ViewChild, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import Quill from 'quill';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import { CopyrightNoticeService } from '../copyright-notice.service';
import { ImageHandler, Options } from 'ngx-quill-upload';
import { CopyrightNoticeModel, ImageDataBase64, PdfDataBase64 } from 'src/app/postenv/models/newsModels';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryTypeService } from "../../../categories/category-type/category-type.service";
import { AuthorService } from "../../../categories/manager-author/manager-author.service";
import { EventsService } from "../../../categories/manager-events/manager-events.service";
import { LayoutEventType } from "../../../../core/constants/events";
import { LEFT_SIDEBAR_TYPE_CONDENSED } from "../../../../layout/shared/config/layout.model";
import { EventService } from "../../../../core/service/event.service";
import { BlockUI, NgBlockUI } from 'ng-block-ui';
import { ManagerPackageService } from 'src/app/postenv/manager-package/manager-package.service';
import { CroppedEvent } from "ngx-photo-editor";
import { FormService } from 'src/app/core/service/form.service';
import { HttpErrorResponse, HttpEventType } from '@angular/common/http';

Quill.register('modules/imageHandler', ImageHandler);

@Component({
    selector: 'app-add-or-edit',
    templateUrl: './add-or-edit.component.html',
    styleUrls: ['./add-or-edit.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class AddOrEditComponent implements OnInit {
    @ViewChild('pdf') public dataFilePdf: any;
    @ViewChild('audio') public dataSound: any;

    @BlockUI() blockUI: NgBlockUI | undefined;


    id?: number;
    baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    pageTitle: BreadcrumbItem[] = [];
    submitted = false;
    formData: FormGroup;
    private isLoadingImage: boolean = false;
    fileNamePdf: any;
    fileNameAudio: any;
    isUpdate: boolean = false;
    quillConfig = {
        toolbar: [
            [{ font: [] }, { size: [] }],
            ["bold", "italic", "underline", "strike"],
            [{ color: [] }, { background: [] }],
            [{ script: "super" }, { script: "sub" }],
            [{ header: [!1, 1, 2, 3, 4, 5, 6] }, "blockquote", "code-block"],
            [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
            ["direction", { align: [] }],
            ["link", "image", "video"],
            ["clean"]
        ],
        imageHandler: {
            upload: (file: File) => {
                return this._copyrightNoticeService.onUploadFile(file).then(result => {
                    return this.baseUrl + result.data;
                });
            },
            accepts: ['png', 'jpg', 'jpeg', 'jfif']
        } as Options,
    };

    dataModel: CopyrightNoticeModel = new CopyrightNoticeModel();
    listAuthor: Array<[]> = [];
    listCategories: any = [];
    listEvents: Array<[]> = [];
    listPackageByOffice: Array<[]> = [];
    imageData?: any = null;
    currentImage: any;
    fileData?: File;
    imageChangedEvent: any;
    progress: number = 0;
    message?: string;

    constructor(
        private _formBuilder: FormBuilder,
        private sanitizer: DomSanitizer,
        private _copyrightNoticeService: CopyrightNoticeService,
        private _toastr: ToastrService,
        private _route: ActivatedRoute,
        private _router: Router,
        private _categoryService: CategoryTypeService,
        private _authorService: AuthorService,
        private _eventService: EventsService,
        private eventService: EventService,
        private _packageService: ManagerPackageService,
        private _formService: FormService
    ) {
        this.formData = this._formBuilder.group({
            id: [null],
            title: [null, [Validators.required, Validators.maxLength(250)]],
            description: [null, [Validators.maxLength(1054)]],
            image: [null],
            order: [null, [Validators.pattern("^[0-9]*$"), Validators.maxLength(11)]],
            content: [null],
            type: [1],
            authorIds: [],
            categorieIds: [null],
            eventIds: [],
            packageIds: [null, [Validators.required]],
            price: [0, [Validators.required, Validators.min(1)]],
            promotionPrice: [0, [Validators.min(0)]],
            stt: [],
            allowPublic: [false],
            allowDownload: [true],
            toBase64: [null],
            imageDataBase64: this._formBuilder.group({
                fileData: [null],
                name: [null],
                path: [null],
                type: [null],
            }),
            audioDataBase64: this._formBuilder.group({
                fileData: [null],
                name: [null],
                path: [null],
                type: [null],
            }),
            pdfTrialDataBase64: this._formBuilder.group({
                fileData: [null],
                name: [null],
                path: [null],
                type: [null],
            }),
            // Cách xử lý mới
            pdfOriginPaths: [],
            pdfMobileDataBase64: this._formBuilder.array([]),
            isNew: [false],
            isMultipleLangage: [false],
        });

        this._route.params.subscribe(params => {
            this.id = params['id'];
        });
        this.eventService.broadcast(LayoutEventType.CHANGE_LEFT_SIDEBAR_TYPE, LEFT_SIDEBAR_TYPE_CONDENSED);
        this.pageTitle = [{
            label: 'Quản lý nội dung gói',
            path: '/news/copyright-notice',
            active: false
        }, { label: this.isUpdate ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }];
    }

    get f() {
        return this.formData.controls;
    }

    get f_value() {
        return this.formData.value;
    }


    get pdfMobileDataBase64(): FormArray {
        return this.formData.get("pdfMobileDataBase64") as FormArray;
    }
    get imageDataBase64(): FormGroup {
        return this.formData.get("imageDataBase64") as FormGroup;
    }

    newPdfMobileDataBase64(data?: PdfDataBase64): FormGroup {
        return this._formBuilder.group({
            id: [data?.id],
            fileData: [data?.fileData],
            name: [data?.name],
            order: [data?.order, [Validators.required, Validators.pattern("^[0-9]*$")]],
            path: [data?.path],
            type: [data?.type, [Validators.required]],
        });
    }

    newAudioDataBase64(data?: PdfDataBase64): FormGroup {
        return this._formBuilder.group({
            fileData: [data?.fileData],
            name: [data?.name],
            path: [data?.path],
            type: [data?.type, [Validators.required]],
        });
    }

    // Thêm file pdf
    addPdfMobileDataBase64() {
        this.pdfMobileDataBase64.push(this.newPdfMobileDataBase64());
    }

    // Xóa file pdf
    removePdfMobileDataBase64(i: number) {
        this.pdfMobileDataBase64.removeAt(i);
    }

    removePdfDesktop(index: number) {
        let lstnew = Object.assign([], this.f_value.pdfOriginPaths);
        lstnew.splice(index, 1)
        this.f.pdfOriginPaths.patchValue(lstnew);
    }

    newImageDataBase64(data?: ImageDataBase64): FormGroup {
        return this._formBuilder.group({
            fileData: [data?.fileData],
            name: [data?.name],
            path: [data?.path],
            type: [data?.type],
        });
    }

    imageCropped(event: CroppedEvent) {
        this.currentImage = event.base64;
        this.fileData = event.file;
        if (event.file) {
            if (event.file?.size > 5242880) {
                this._toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
                    timeOut: 2000
                });
                return;
            }

            const datanew = new ImageDataBase64();
            datanew.fileData = `${event.base64}`.split("base64,")[1];
            datanew.name = event.file?.name;
            datanew.type = event.file?.type ?? 'image/jpeg';
            datanew.path = '';
            this.formData.controls['imageDataBase64'].reset(datanew);
        }
    }

    onImageProgress(event: any) {
        this.imageChangedEvent = event;
        this.isLoadingImage = false;
    }

    onPdfMobileProgress(event: any) {
        this.blockUI?.start('Đang xử lý...');
        const files = event.target.files;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (file.size > 471859200) {
                this._toastr.error('File tải lên không được vượt quá 100mb!', 'Lỗi', {
                    timeOut: 2000
                });
                this.blockUI?.stop();
                return;
            }
        }

        for (let i = 0; i < files.length; i++) {
            const file = files[i];

            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (data) => {
                const dataNew = new PdfDataBase64();
                dataNew.name = file.name;
                dataNew.type = file.type;
                dataNew.order = 1;
                dataNew.fileData = `${reader.result}`.split("base64,")[1];
                (this.formData.get("pdfMobileDataBase64") as FormArray).push(this.newPdfMobileDataBase64(dataNew));

                if (i == files.length - 1)
                    this.blockUI?.stop();
            };
        }
    }

    onPdfTrialProgress(event: any) {
        this.blockUI?.start('Đang xử lý...');
        const file = event.target.files[0];

        if (file.size > 157286400) {
            this._toastr.error('File tải lên không được vượt quá 100mb!', 'Lỗi', {
                timeOut: 2000
            });
            this.blockUI?.stop();
            return;
        }


        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (data) => {
            const dataNew = new PdfDataBase64();
            dataNew.name = file.name;
            dataNew.type = file.type;
            dataNew.order = 1;
            dataNew.fileData = `${reader.result}`.split("base64,")[1];
            this.formData.controls['pdfTrialDataBase64'].reset(dataNew);
            this.blockUI?.stop();
        };
    }

    onAudioProgress(event: any) {
        const file = event.target.files[0];

        const sizeInBytes: number = file.size;
        if (sizeInBytes > 157286400) {
            this._toastr.error('File tải lên không được vượt quá 100mb!', 'Lỗi', {
                timeOut: 2000
            });
            this.dataSound.nativeElement.value = '';
            return;
        }

        let allImages: Array<string> = ['audio/mpeg'];

        if (allImages.indexOf(file.type) === -1) {
            this._toastr.error('File tải lên không đúng định dạng!', 'Lỗi', {
                timeOut: 2000
            });
            this.dataSound.nativeElement.value = '';
            return;
        }
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (data) => {
            const dataNew = new PdfDataBase64();
            dataNew.name = file.name;
            dataNew.type = file.type;
            dataNew.fileData = `${reader.result}`.split("base64,")[1];

            this.formData.controls['audioDataBase64'].reset(dataNew);
        };
    }

    getPreviewUrl(f: File) {
        if (this.isLoadingImage == false) {
            if (typeof f == 'string')
                this.imageData = this.sanitizer.bypassSecurityTrustStyle(`url('${f}')`);
            else
                this.imageData = this.sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(f) + ')');

            this.isLoadingImage = true;
        }
        return this.imageData;
    }

    onRemove() {
        this.dataModel.imageDataBase64 = new ImageDataBase64();
        this.imageData = null;
        this.f.imageDataBase64.setValue(null);
    }

    onClick(event: any): void {
        event.stopPropagation();
    }

    onGetCategories() {
        this._copyrightNoticeService.onGetCategories()
            .subscribe((data: { data: any; }) => {
                this.listCategories = data.data;
            });
    }

    onGetnameFile(path: any) {
        if (path) {
            const newpath = path.substring(path.lastIndexOf('/') + 1);
            return newpath.substring(newpath.length - 30, newpath.length);
        }
    }

    onDeleteFile(type: number) {
        if (type == 2) {
            const dataNew = new PdfDataBase64();
            dataNew.name = '';
            dataNew.type = 'application/pdf';
            dataNew.fileData = '';

            this.formData.controls['audioDataBase64'].reset(dataNew);
        } else if (type == 1) {
            const dataNew = new PdfDataBase64();
            dataNew.name = '';
            dataNew.type = 'application/pdf';
            dataNew.fileData = '';

            this.formData.controls['pdfTrialDataBase64'].reset(dataNew);
        }
    }

    onGetListAuthor() {
        this._authorService.getListItemAuthor().pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.listAuthor = data.data;
            })
    }

    onGetListEvents() {
        this._eventService.getListItem().pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.listEvents = data.data;
            }
        );
    }

    async onGetDetail(id: number) {
        await this._copyrightNoticeService.onGetDetail(id)
            .then(res => {
                this.formData.reset();
                this.pdfMobileDataBase64.reset();
                this.formData.patchValue(res.data);
                if (res.data.pathAudio) {
                    this.fileNameAudio = res.data.pathAudio.replace(/^.*[\\\/]/, '');
                }

                this.currentImage = this.baseUrl + res.data.imageDataBase64.path;

                this.isLoadingImage == false

                res.data.pdfMobileDataBase64.forEach((item: any) => {
                    const dataNew = new PdfDataBase64();
                    dataNew.id = item.id;
                    dataNew.name = item.name;
                    dataNew.type = item.type;
                    dataNew.order = item.order;
                    (this.formData.get("pdfMobileDataBase64") as FormArray).push(this.newPdfMobileDataBase64(dataNew))
                });
            });
    }

    onAddOrEdit() {
        this._formService.onTrimDataForm(this.formData);
        
        if (this.formData.value.promotionPrice >= this.formData.value.price) {
            this._toastr.error('Giá khuyến mãi không được lớn hơn giá gốc!', 'Lỗi', {
                timeOut: 2000
            })
        }

        if (!this.f['imageDataBase64'].value || !this.f['imageDataBase64'].value.type) {
            this._toastr.error('Ảnh không được để trống!', 'Lỗi', {
                timeOut: 2000
            });
            return;
        }

        this.dataModel = Object.assign(this.dataModel, this.formData.value as CopyrightNoticeModel);
        this.submitted = true;
        if (this.formData.valid && this.dataModel.imageDataBase64 && this.formData.value.promotionPrice < this.formData.value.price) {
            this._copyrightNoticeService.onCreateOrEdit(this.dataModel)
                .pipe(finalize(() => { this.submitted = false; }))
                .subscribe((success: any) => {
                    if (success.message === 'Thêm thành công') {
                        this._toastr.success('Thêm mới nội dung gói thành công', 'Thành công', {
                            timeOut: 2000
                        });
                    } else {
                        this._toastr.success('Cập nhật nội dung gói thành công', 'Thành công', {
                            timeOut: 2000
                        });
                    }

                    this._router.navigate(['/news/copyright-notice']);
                });
        }
    }

    onGetPackageByOffice() {
        this._packageService.getListItemPackageByOffice()
            .subscribe(
                data => {
                    this.listPackageByOffice = data.data;
                }
            );
    }

    onFileProgress(event: any) {
        this.imageChangedEvent = event;
        const mimeType = event.target.files[0].type;
        if (event.target.files && event.target.files[0]) {
            const reader = new FileReader();
            reader.readAsDataURL(event.target.files[0]); // read file as data url
            // tslint:disable-next-line:no-shadowed-variable
            reader.onload = (event) => { // called once readAsDataURL is completed
            };
        }
        if (mimeType.match(/image\/*/) == null) {
            this._toastr.error('File tải lên không phải file ảnh', 'Lỗi tải file', {
                toastClass: 'toast ngx-toastr',
                closeButton: true
            });
            return;
        }
    }

    errorHandler($event: any) {
        $event.target.src = '/assets/images/logo/default-image.png';
    }

    changeAllow(e: any) {
        this.formData.controls.allowPublic.setValue(e.target.checked);
    }

    changeAllowDownload(e: any) {
        this.formData.controls.allowDownload.setValue(e.target.checked);
    }

    changeIsNew(e: any) {
        this.formData.controls.isNew.setValue(e.target.checked);
    }

    changeIsMultipleLangage(e: any) {
        this.formData.controls.isMultipleLangage.setValue(e.target.checked);
    }

    onPdfProgress(event: any) {
        this.blockUI?.start('Đang xử lý...');
        const files = event.target.files;

        if (files.length > 5) {
            this._toastr.error('Số lượng file tải lên không vượt quá 5 file!', 'Lỗi', {
                timeOut: 2000
            });
            this.blockUI?.stop();
            return;
        }

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (file.size > 471859200) {
                this._toastr.error('File tải lên không được vượt quá 300mb!', 'Lỗi', {
                    timeOut: 2000
                });
                this.blockUI?.stop();
                return;
            }
        }


        let arrPathPdf: any[] = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];

            this._copyrightNoticeService.uploadFile(file)
                .subscribe({
                    next: (event: any) => {
                        if (event && event.total && event.type === HttpEventType.UploadProgress)
                            this.progress = Math.round(100 * event.loaded / event.total);
                        else if (event.type === HttpEventType.Response) {
                            if (event.body.success) {
                                arrPathPdf.push(event.body.path);
                                if (i == files.length - 1) {
                                    this.formData.controls.pdfOriginPaths.patchValue(arrPathPdf);
                                }
                            } else {
                                this._toastr.error(event.body.message, 'Lỗi', { timeOut: 2000 });
                            }
                        }
                    },
                    error: (err: HttpErrorResponse) => this._toastr.error(err.message, 'Lỗi', { timeOut: 2000 }),
                    complete: () => { this.blockUI?.stop(); }
                });
        }
    }

    async ngOnInit(): Promise<void> {
        this.onGetCategories();
        if (this.id != null) {
            await this.onGetDetail(this.id);
            this.isUpdate = true;
        }
        this.onGetListAuthor();
        this.onGetListEvents();
        this.onGetPackageByOffice();
    }
}

