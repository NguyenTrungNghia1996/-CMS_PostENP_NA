import { Component, OnInit, TemplateRef, ViewEncapsulation } from '@angular/core';
import { DomSanitizer } from "@angular/platform-browser";
import { BreadcrumbItem } from "../../../shared/page-title/page-title/page-title.model";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { ProductCategoryModel } from "../../models/product";
import { finalize } from "rxjs/operators";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ManagerProductService } from "../manager-product.service";
import { ToastrService } from "ngx-toastr";
import { PageModel } from "../../models/models";
import { environment } from "../../../../environments/environment";
import Swal from "sweetalert2";
import { CateforiesService } from './catefories.service';

@Component({
    selector: 'app-product-category',
    templateUrl: './product-category.component.html',
    styleUrls: ['./product-category.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class ProductCategoryComponent implements OnInit {
    isLoading: boolean = false;
    modelCategory: ProductCategoryModel = new ProductCategoryModel();
    dataImage: any;
    pageTitle: BreadcrumbItem[] = [];
    submitted = false;
    isCheckValidate = false;
    modalForm: FormGroup;
    idSuccess: boolean = false;
    pageModel: PageModel = new PageModel();
    baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    parents: any = [];
    lstTypes = [
      { text: 'Tin tức', value: 1 },
      { text: 'Bài viết', value: 2 },
      { text: 'Link', value: 9 }
    ];

    constructor(
        private readonly _sanitizer: DomSanitizer,
        private readonly _modalService: NgbModal,
        private readonly _formBuilder: FormBuilder,
        private readonly _managerProductService: ManagerProductService,
        private readonly _toastr: ToastrService,
        private readonly _cateforiesService: CateforiesService
    ) {
        this.modalForm = this._formBuilder.group({
            id: [null],
            title: [null, Validators.required],
            isHome: [null, Validators.required],
            image: [null],
            description: [null],
            order: [null],
            isTop: [null],
            parentId: [null],
            fileData: [null],
            path: [null],
            type: [null],
            link: [null],
            linkBanner: [null],
        });
        this.pageTitle = [{ label: 'Quản lý danh mục', path: '/', active: true }];
    }

    get f_value(){
        return this.modalForm.value;
    }

    get f() {
        return this.modalForm.controls;
    }

    onSelect(event: any) {
        this.modelCategory.fileData = event.addedFiles[0];
        this.isLoading = false;
    }

    onRemove(event: any) {
        this.modelCategory.fileData = undefined;
        this.modelCategory.image = '';
    }

    onClick(event: any): void {
        event.stopPropagation();
    }

    getPreviewUrl() {
        if (!this.isLoading) {
            this.isLoading = true;
            if (typeof this.modelCategory.fileData == "string")
                this.dataImage = this._sanitizer.bypassSecurityTrustStyle('url(' + this.modelCategory.fileData + ')');
            else
                this.dataImage = this._sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelCategory.fileData) + ')');
        }
        return this.dataImage;
    }

    async openModalWithSize(content: TemplateRef<NgbModal>, size: string, id?: number): Promise<void> {
        this.submitted = false;
        this.modelCategory = new ProductCategoryModel();
        this.onGetParents(id);
        this._modalService.open(content, { size: size });
    }

    getListProductCategory() {
        this._managerProductService.getListProductCategory(this.pageModel).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                const keyWord = this.pageModel.keyWord;
                this.pageModel = data;
                this.pageModel.keyWord = keyWord;
                this.pageModel.totalRecords = data.totalItemCount;
                this.pageModel.page = data.pageNumber;
            }
        );
    }

    getDetailProductCategory(content: TemplateRef<NgbModal>, id: number) {
        this.submitted = false;
        if (id) {
            this.idSuccess = true;
        }
        this._managerProductService.getDetailById(id)
            .subscribe(
                data => {
                    this.onGetParents(id);
                    this.modalForm.patchValue(data.data);
                    this.isCheckValidate = false;
                    this.isLoading = false;
                    this.modelCategory = data.data;
                    if (data.data.image) {
                        this.modelCategory.fileData = this.baseUrl + data.data.image;
                    }
                    this._modalService.open(content, { size: 'lg' });
                }
            );
    }

    onPageChange(numberPage: number) {
        this.pageModel.page = numberPage;
        this.getListProductCategory();
    }

    onConfirmDeleteById(id: number) {
        Swal.fire({
            title: 'Xóa thông báo',
            text: 'Bạn có muốn xóa danh mục này?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            cancelButtonText: 'Hủy bỏ',
            confirmButtonText: 'Đồng ý',
            customClass: {
                confirmButton: 'btn btn-primary',
                cancelButton: 'btn btn-danger ml-1'
            }
        }).then((result: { isConfirmed: any; }) => {
            if (result.isConfirmed) {
                this._managerProductService.deleteById(id).pipe(
                    finalize(() => {
                    }),
                ).subscribe(data => {
                    this._toastr.success('Xóa danh mục thành công', 'Thành công', {
                        timeOut: 2000
                    });
                    this.getListProductCategory();
                })
            }
        });
    }

    onGetParents(id?: number) {
        this._cateforiesService.GetParents(id)
            .subscribe(data => {
                this.parents = data;
            });
    }

    onSubmit() {
        this.isCheckValidate = true;
        this.submitted = true;
        if (this.modalForm.invalid) {
            return;
        }
        this._managerProductService.addOrEdit(this.modalForm.value)
            .subscribe(
                data => {
                    if (data.success) {
                        this._toastr.success(this.idSuccess ? 'Cập nhật thông báo thành công!' : 'Thêm mới thông báo thành công!', 'Thành công', {
                            timeOut: 2000
                        });
                        this._modalService.dismissAll('Thành Công !');
                        this.getListProductCategory();
                    } else {
                        this._toastr.error(data.message, 'Lỗi', {});
                    }
                }
            );
    }

    

    ngOnInit(): void {
        this.getListProductCategory();
    }
}
