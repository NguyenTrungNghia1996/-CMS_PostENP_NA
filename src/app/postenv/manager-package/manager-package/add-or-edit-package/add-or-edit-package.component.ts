import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TimePackageService } from 'src/app/postenv/categories/time-package/time-package.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { ManagerPackageService } from '../../manager-package.service';
import { finalize } from 'rxjs/operators';
import { PackageModel } from 'src/app/postenv/models/models';
import { DomSanitizer } from '@angular/platform-browser';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { CategoryTypeService } from 'src/app/postenv/categories/category-type/category-type.service';
import { AuthorService } from 'src/app/postenv/categories/manager-author/manager-author.service';
import { EventsService } from 'src/app/postenv/categories/manager-events/manager-events.service';
import { AuthenticationService } from 'src/app/core/service/auth.service';
import { COMMON } from 'src/app/postenv/models/enum';
import { CroppedEvent } from "ngx-photo-editor";
import { FormService } from 'src/app/core/service/form.service';

@Component({
    selector: 'app-add-or-edit-package',
    templateUrl: './add-or-edit-package.component.html',
    styleUrls: ['./add-or-edit-package.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class AddOrEditPackageComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    idPackage: any = null;
    submitted: boolean = false;
    formDataPackage: FormGroup;
    listDuration: Array<[]> = [];
    listEditorOffice: Array<[]> = [];
    listAuthor: Array<[]> = [];
    modelPackage: PackageModel = new PackageModel();
    dataImage: any;
    isLoading: boolean = false;
    isUpdate: boolean = false;
    baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    listCategory: Array<[]> = [];
    listEvents: Array<[]> = [];
    listNewspaper: Array<[]> = [];
    listAccountOfCard: Array<[]> = [];
    loggedInUser: any = {};
    mainEditorId = COMMON.MAIN_ID;
    imageChangedEvent: any;
    currentImage: any;

    constructor(
        private _router: Router,
        private route: ActivatedRoute,
        private _formBuilder: FormBuilder,
        private _timePackageService: TimePackageService,
        private _packageService: ManagerPackageService,
        private sanitizer: DomSanitizer,
        private toastr: ToastrService,
        private _categoryService: CategoryTypeService,
        private _authorService: AuthorService,
        private _eventService: EventsService,
        private _authService: AuthenticationService,
        private _formService: FormService
    ) {
        this.loggedInUser = this._authService.currentUser();
        this.formDataPackage = this._formBuilder.group({
            id: [null],
            name: [null, [Validators.required]],
            price: [0, [Validators.required, Validators.min(1)]],
            description: [null],
            type: [1],
            duration: [null, [Validators.required]],
            image: [null],
            content: [null],
            promotionPrice: [null],
            isTrial: [null],
            isHot: [null],
            editorialIds: [null],
            authorIds: [],
            eventIds: [], 
            categoriesIds: [],
            hasAccountTrial: [false],
            accountOfCardId: [null],
            order: [null, [Validators.min(0), Validators.pattern("^[0-9]*$")]],
        })
        this.route.params.subscribe(val => {
            this.idPackage = parseInt(val['id']);
        });
        this.pageTitle = [{
            label: 'Quản lý gói',
            path: '/package/list',
            active: false
        }, { label: this.idPackage ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }];
    }

    onGetListItem() {
        this._timePackageService.onGetListItem()
            .subscribe(result => {
                this.listDuration = result.data;
            });
    }

    onGetListEditorOffice() {
        this._packageService.getListOfficeEditor().pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.listEditorOffice = data.data
            }
        );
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

    onSelect(event: any) {
        this.imageChangedEvent = event;
        this.isLoading = false;
    }

    imageCropped(event: CroppedEvent) {
        this.currentImage = event.base64;
        this.modelPackage.fileData = event.file
        if (event.file) {
            if (event.file?.size > 5242880) {
                this.toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
                    timeOut: 2000
                });
                return;
            }
        }
        
    }

    errorHandler($event: any) {
        $event.target.src = '/assets/images/logo/default-image.png';
    }

    onRemove(event: any) {
        this.modelPackage.fileData = undefined;
        this.modelPackage.image = '';
        this.formDataPackage.controls['image'].setValue(null);
    }

    onClick(event: any): void {
        event.stopPropagation();
    }

    getPreviewUrl() {
        if (this.isLoading == false) {
            this.isLoading = true;
            if (typeof this.modelPackage.fileData == "string")
                this.dataImage = this.sanitizer.bypassSecurityTrustStyle(`url('${this.modelPackage.fileData}')`);
            else
                this.dataImage = this.sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelPackage.fileData) + ')');
        }
        return this.dataImage;
    }

    onAddOrEdit() {
        this._formService.onTrimDataForm(this.formDataPackage);
        this.submitted = true;
        if (!this.formDataPackage.value.promotionPrice) {
            this.formDataPackage.value.promotionPrice = 0;
        }
        if (this.formDataPackage.value.type === 1) {
            this.formDataPackage.value.categoriesIds = [];
            this.formDataPackage.value.eventIds = [];
            this.formDataPackage.value.authorIds = [];
        }
        if (this.formDataPackage.value.type === 2) {
            this.formDataPackage.value.eventIds = [];
            this.formDataPackage.value.categoriesIds = [];
        }
        if (this.formDataPackage.value.type === 3) {
            this.formDataPackage.value.eventIds = [];
            this.formDataPackage.value.authorIds = [];
        }
        if (this.formDataPackage.value.type === 4) {
            this.formDataPackage.value.authorIds = [];
            this.formDataPackage.value.categoriesIds = [];
        }
        if (this.formDataPackage.value.promotionPrice >= this.formDataPackage.value.price) {
            this.toastr.error('Giá khuyến mãi phải nhỏ hơn giá gốc', 'Lỗi', {
                timeOut: 2000
            });
            return;
        }

        this.modelPackage = Object.assign(this.modelPackage, this.formDataPackage.value as PackageModel);
        if (this.modelPackage.id == null) {
            this.modelPackage.id = 0;
        }
        if (!this.modelPackage.fileData) {
            this.toastr.error('Ảnh gói không được để trống!', 'Lỗi', {
                timeOut: 2000
            });
            return;
        }

        if (this.formDataPackage.valid && this.modelPackage.fileData && this.formDataPackage.value.promotionPrice < this.formDataPackage.value.price) {
            this._packageService.addOrEdit(this.modelPackage).pipe(
                finalize(() => {
                    this.submitted = false;
                }),
            ).subscribe(
                data => {
                    this.toastr.success(this.isUpdate ? 'Cập nhật gói thành công!' : 'Thêm mới gói thành công!', 'Thành công', {
                        timeOut: 2000
                    });
                    this._router.navigate(['package/list']).then();
                }
            );

        }
    }

    getDetailPackage(id: number) {
        this.isUpdate = true;
        this._packageService.getDetailById(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.formDataPackage.patchValue(data.data);
                this.modelPackage = data.data;
                this.isLoading = false;
                if (data.data.image) {
                    this.modelPackage.fileData = this.baseUrl + data.data.image;
                    this.currentImage = this.baseUrl + data.data.image;
                }
            }
        );
    }

    onGetListCategory() {
        this._categoryService.getListItemCategoryType().pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.listCategory = data.data
            }
        );
    }

    onBack() {
        this._router.navigate(['package/list']).then();
    }

    get f() {
        return this.formDataPackage.controls;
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

    onGetListAccountOfCard() {
        this._packageService.onGetListAccountOfCard().subscribe(result => {
            this.listAccountOfCard = result;
        });
    }

    ngOnInit(): void {
        if (this.idPackage) {
            this.getDetailPackage(this.idPackage);
        }
        this.onGetListItem();
        this.onGetListEditorOffice();
        this.onGetListCategory();
        this.onGetListAuthor();
        this.onGetListEvents();
        this.onGetListAccountOfCard();
    }

}
