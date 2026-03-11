import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { CategoryTypeModel, PageModel } from '../../models/models';
import { CategoryTypeService } from './category-type.service';
import { finalize } from 'rxjs/operators';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { FormService } from 'src/app/core/service/form.service';
import { BlockUI, NgBlockUI } from 'ng-block-ui';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-category-type',
  templateUrl: './category-type.component.html',
  styleUrls: ['./category-type.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class CategoryTypeComponent implements OnInit {

  @BlockUI() blockUI: NgBlockUI | undefined;

  public modalFormCategoryType: FormGroup;
  pageModel: PageModel = new PageModel();
  public modelCategoryType: CategoryTypeModel = new CategoryTypeModel();
  public isUpdate = false;
  public isCheckValidate = false;
  submitted = false;
  public lstParent: any = [];
  public lstParentAddorEdit: any = [];
  pageTitle: BreadcrumbItem[] = [];
  public SelectionType = SelectionType;
  public ColumnMode = ColumnMode;
  public isLanguage: boolean = false;
  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  constructor(
    private _formBuilder: FormBuilder,
    private _modalService: NgbModal,
    private _categoryTypeService: CategoryTypeService,
    private _toastr: ToastrService,
    private _formService: FormService
  ) {
    this.modalFormCategoryType = this._formBuilder.group({
      id: [null],
      name: [null, [Validators.required]],
      order: [null, [Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      description: [null],
      parentId: [null],
      image: [null]
    });
    this.pageModel.pageSize = 100;
    this.pageTitle = [{ label: 'Quản lý chuyên mục', path: '/', active: true }];
  }

  get f() {
    return this.modalFormCategoryType.controls;
  }

  get f_value() {
    return this.modalFormCategoryType.value;
  }

  getListCategoryType(): void {
    this._categoryTypeService.getListCategoryType(this.pageModel)
      .subscribe(res => {
        this.pageModel.result = res.data.result;
        this.pageModel.firstItemOnPage = res.data.firstItemOnPage;
        this.pageModel.totalRecords = res.data.totalItemCount;
      });
  }

  openModal(content: any, id?: number) {
    this.submitted = false;
    return this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', animation: false, size: 'lg' });
  }

  async getFormCategoryType(content: any) {
    this.isCheckValidate = false;
    this.isUpdate = false;
    this.modelCategoryType = new CategoryTypeModel();
    this.modalFormCategoryType.reset();
    await this.onGetParent();
    this.openModal(content);
  }

  onTreeAction(event: any) {
    const index = event.rowIndex;
    const row = event.row;
    if (row.treeStatus === 'collapsed') {
      row.treeStatus = 'expanded';
    } else {
      row.treeStatus = 'collapsed';
    }
    this.pageModel.result = [...this.pageModel.result];
  }

  onSubmit() {
    this._formService.onTrimDataForm(this.modalFormCategoryType);
    this.isCheckValidate = true;
    this.submitted = true;
    this.modelCategoryType = this.modalFormCategoryType.value as CategoryTypeModel;
    if (this.modelCategoryType.id == null) {
      this.modelCategoryType.id = 0;
    }
    if (this.modalFormCategoryType.invalid) {
      return;
    }
    this._categoryTypeService.addOrEdit(this.modelCategoryType).pipe(
      finalize(() => {
        this.submitted = false;
      }),
    ).subscribe(
      data => {
        this._toastr.success(this.isUpdate ? 'Cập nhật chủ đề thành công!' : 'Thêm mới chủ đề thành công', 'Thành công', {
          timeOut: 2000
        });
        this.getListCategoryType();
        this._modalService.dismissAll('Thành Công!');
      }
    );
  }

  onPageChange(numberPage: number) {
    this.pageModel.page = numberPage;
    this.getListCategoryType();
  }

  onConfirmDeleteById(id: number) {
    Swal.fire({
      title: 'Xóa chuyên mục',
      text: 'Bạn có muốn xóa chuyên mục',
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
        this._categoryTypeService.deleteById(id).pipe(
          finalize(() => {
          }),
        ).subscribe(() => {
          this._toastr.success('Xóa chủ đề thành công !', 'Thành công', {
            timeOut: 2000
          });
          this.getListCategoryType();
        })
      }
    });
  }

  async getDetailCategoryType(content: any, id: number) {
    this.isUpdate = true;
    await this.onGetParent(id);
    this._categoryTypeService.getDetailById(id).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.isCheckValidate = false;
        // this.modalFormCategoryType = data.data;
        this.modalFormCategoryType.patchValue(data.data);
        this.openModal(content, id);
      }
    );
  }

  async onGetParent(id?: number) {
    await this._categoryTypeService.onGetParent(id).then(
      data => {
        this.lstParent = data.result;
      }
    );
  }

  onPdfProgress(event: any) {
    const file = event.target.files[0];
    this._categoryTypeService.onUploadFile(file)
      .subscribe(res => {
        this.f.image.patchValue(res.data);
      })
  }

  deleteImage() {
    this.f.image.patchValue(null);
  }

  ngOnInit(): void {
    this.getListCategoryType();
  }
}
