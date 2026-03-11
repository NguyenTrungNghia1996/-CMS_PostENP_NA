import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {BreadcrumbItem} from "../../../shared/page-title/page-title/page-title.model";
import {PageModel} from "../../models/models";
import {environment} from "../../../../environments/environment";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {DomSanitizer} from "@angular/platform-browser";
import {FormBuilder} from "@angular/forms";
import {ManagerProductService} from "../manager-product.service";
import {ToastrService} from "ngx-toastr";
import {finalize} from "rxjs/operators";
import {ProductService} from "./product.service";
import Swal from "sweetalert2";

@Component({
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class ProductComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    pageModel: PageModel = new PageModel();
    baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    submitted = false;

    constructor(
        private sanitizer: DomSanitizer,
        private modalService: NgbModal,
        private _formBuilder: FormBuilder,
        private _managerProductService: ManagerProductService,
        private _toastr: ToastrService,
        private _productService: ProductService
    ) {
    }

    paginate(numberPage: number): void {
        this.pageModel.pageNumber = numberPage;
        this.listProduct();
    }

    listProduct(): void {
        this.pageModel.keyWord = this.pageModel.keyWord.trim();
        this._productService
            .getListProduct(this.pageModel)
            .pipe(finalize(() => {
            }))
            .subscribe((data) => {
                const keySearch = this.pageModel.keyWord;
                this.pageModel.result = data.data.result;
                this.pageModel.keyWord = keySearch;
                this.pageModel.firstItemOnPage = data.data.firstItemOnPage;
                this.pageModel.totalItemCount = data.data.totalItemCount;
            });
    }

    onDeleteBookConfirm(item: any) {
        Swal.fire({
            title: "Xóa sản phẩm",
            text: "Bạn có muốn xóa sản phẩm " + item.name,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            cancelButtonText: "Hủy bỏ",
            confirmButtonText: "Đồng ý",
            customClass: {
                confirmButton: "btn btn-primary",
                cancelButton: "btn btn-danger ml-1",
            },
        }).then((result: { isConfirmed: any }) => {
            if (result.isConfirmed) {
                this.onDeleteBook(item.id);
            }
        });
    }

    onDeleteBook(id: number) {
        this._productService
            .deleteById(id)
            .pipe(finalize(() => {
            }))
            .subscribe((data) => {
                this._toastr.success("Xóa sản phẩm thành công", "Thành công", {
                    timeOut: 3000,
                });
                this.listProduct();
            });
    }

    ngOnInit(): void {
        this.listProduct()
    }

}
