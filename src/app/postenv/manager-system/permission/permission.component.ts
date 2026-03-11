import { Component, OnInit, TemplateRef, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Column } from 'src/app/shared/advanced-table/advanced-table.component';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { MenuModel, PageModel } from '../../models/models';
import { PermissionService } from './permission.service';
import { finalize } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
import { ColumnMode, SelectionType } from "@swimlane/ngx-datatable";
import { FormService } from 'src/app/core/service/form.service';

@Component({
    selector: 'app-permission',
    templateUrl: './permission.component.html',
    styleUrls: ['./permission.component.scss'],
    encapsulation: ViewEncapsulation.None,
})

export class PermissionComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    formData: FormGroup;
    columns: Column[] = [];
    pageSizeOptions: number[] = [10, 25, 50, 100];
    pagingModel: PageModel = new PageModel();
    public dataModel: MenuModel = new MenuModel();
    submitted = false;
    public lstParent: any = [];
    public ColumnMode = ColumnMode;
    public SelectionType = SelectionType;
    public isUpdate: boolean = false;

    constructor(
        private _formBuilder: FormBuilder,
        private _permissionService: PermissionService,
        private modalService: NgbModal,
        private _toastrService: ToastrService,
        private _formService: FormService
    ) {
        this.pageTitle = [{ label: 'Hệ thống', path: '/' }, { label: 'Chức năng', path: '/', active: true }];
        this.formData = this._formBuilder.group({
            id: [null],
            key: [null, [Validators.minLength(2), Validators.required, Validators.maxLength(50)]],
            icon: [null, [Validators.maxLength(50)]],
            label: [null, [Validators.minLength(2), Validators.required, Validators.maxLength(200)]],
            isTitle: [null, [Validators.required]],
            parentKey: [""],
            order: [null],
            link: [null, [Validators.maxLength(200)]],
            permissions: this._formBuilder.array([])
        });
        this.pagingModel.pageSize = 100;
    }

    get f() {
        return this.formData.controls;
    }

    get permissions(): FormArray {
        return this.formData.get("permissions") as FormArray
    }

    clearFormArray = (formArray: FormArray) => {
        while (formArray.length !== 0) {
          formArray.removeAt(0)
        }
      }

    // Khởi tạo chức năng
    newPermission(id?: any, menuId?: any, name?: string, path?: string, classAction?: string): FormGroup {
        return this._formBuilder.group({
            id: [id],
            menuId: [menuId],
            classAction: [classAction],
            name: [name, [Validators.minLength(3), Validators.required,]],
            path: [path, [Validators.minLength(3), Validators.required,]],
        });
    }

    // Thêm chức năng
    addPermission() {
        this.permissions.push(this.newPermission());
    }

    // Xóa chức năng
    removePermission(i: number) {
        this.permissions.removeAt(i);
    }

    onAddOrEdit() {
        this._formService.onTrimDataForm(this.formData);
        this.dataModel = Object.assign(this.dataModel, this.formData.value as MenuModel);
        this.submitted = true;
        if (this.formData.valid) {
            this._permissionService.onCreateOrEdit(this.dataModel)
                .pipe(
                    finalize(() => {
                        this.submitted = false;
                    }),
                ).subscribe((res: any) => {
                    this.onGetData();
                    if (res.message === 'Cập nhật thành công') {
                        this._toastrService.success('Cập nhật chức năng thành công!', 'Thành công', {
                            timeOut: 2000
                        });
                    } else {
                        this._toastrService.success('Thêm mới chức năng thành công!', 'Thành công', {
                            timeOut: 2000
                        });
                    }
                    this.onGetData();
                    this.modalService.dismissAll();
                });
        }
    }

    onGetData(): void {
        this._permissionService.onGetPermission(this.pagingModel)
            .subscribe(data => {
                data.data.result.forEach((element: { permissions: { [x: string]: any; }[]; }) => {
                    element.permissions = element.permissions.map(function (a: { [x: string]: any; }) {
                        return a["name"];
                    });
                });
                this.pagingModel.result = data.data.result;
                this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
                this.pagingModel.totalRecords = data.data.totalItemCount;
            });
    }

    onTreeAction(event: any) {
        const index = event.rowIndex;
        const row = event.row;
        if (row.treeStatus === 'collapsed') {
            row.treeStatus = 'expanded';
        } else {
            row.treeStatus = 'collapsed';
        }
        this.pagingModel.result = [...this.pagingModel.result];
    }

    async onGetParent(id?: number) {
        await this._permissionService.onGetParent(id).then(
            data => {
                this.lstParent = data.result;
            }
        );
    }

    paginate(event: number): void {
        this.pagingModel.page = event;
        this.onGetData();
    }

    async openModalWithSize(content: TemplateRef<NgbModal>, size: string, id?: number): Promise<void> {
        this.submitted = false;
        await this.onGetParent(id);
        this.formData.reset();
        this.permissions.reset();
        this.clearFormArray(this.permissions);
        this.formData.controls['isTitle'].setValue(false);
        this.formData.controls['parentKey'].setValue("");
        if (id) {
            this.isUpdate = true;
            this._permissionService.onGetDetail(id)
                .subscribe(data => {
                    this.formData.patchValue(data.data);
                    data.data.permissions.forEach((item: { id: number | undefined; menuId: number | undefined; name: string | undefined; path: string | undefined; classAction: string | undefined }) => {
                        (this.formData.get("permissions") as FormArray).push(this.newPermission(item.id, item.menuId, item.name, item.path, item.classAction))
                    });
                });
        } else {
            this.isUpdate = false;
        }
        this.modalService.open(content, { size: size });
    }

    onComfirmDelete(item: any) {
        Swal.fire({
            title: 'Xóa chức năng',
            text: `Bạn có muốn xóa chức năng này`,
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
                this._permissionService.onDelete(item.id)
                    .subscribe(data => {
                        this._toastrService.success('Xóa chức năng', 'Thành công', {
                            timeOut: 2000,
                        });
                        this.onGetData();
                    });
            }
        });
    }

    ngOnInit(): void {
        this.onGetData();
    }
}
