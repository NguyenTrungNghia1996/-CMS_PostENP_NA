import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { PackageExtendService } from './package-extend.service';
import { PageModel } from '../../models/models';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ManagerPackageService } from '../manager-package.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-package-extend',
  templateUrl: './package-extend.component.html',
  styleUrls: ['./package-extend.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class PackageExtendComponent implements OnInit {

  pageModel: PageModel = new PageModel();
  pageTitle: BreadcrumbItem[] = [];
  formModel: FormGroup;
  submitted = false;
  packageItems: any = [];

  constructor(
    private readonly _formBuilder: FormBuilder,
    private readonly _packageExtendService: PackageExtendService,
    private readonly _modalService: NgbModal,
    private readonly _package: ManagerPackageService,
    private readonly _toastr: ToastrService,
  ) {
    this.pageModel.pageSize = 1000;
    this.pageTitle = [{ label: 'Quản lý gói', path: '/', active: true }];

    this.formModel = this._formBuilder.group({
      id: [null],
      packageId: [null, [Validators.required]],
      packageExtendId: [null, [Validators.required]],
      number: [null]
    });
  }

  get f() {
    return this.formModel.controls;
  }

  get f_value() {
    return this.formModel.value;
  }


  openModal(content: any, id?: number) {
    this.submitted = false;
    if (id)
      this.GetDetail(id);
    return this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', animation: false, size: 'lg' });
  }

  GetPackageItem() {
    this._package.getListItemPackage()
      .subscribe(res => {
        this.packageItems = res.data;
      })
  }

  GetPageList() {
    this._packageExtendService.getList(this.pageModel)
      .subscribe(res => {
        this.pageModel.result = res.result;
        this.pageModel.totalItemCount = res.totalItemCount;
        this.pageModel.firstItemOnPage = res.firstItemOnPage;
      });
  }

  AddOrEdit() {
    if (this.formModel.invalid) {
      this._toastr.error('Dữ liệu không hợp lệ', 'Lỗi', {
        timeOut: 2000
      });

      return;
    }
    this._packageExtendService.addOrEdit(this.formModel.value)
      .subscribe(res => {
        this._toastr.success('Dữ liệu đã được cập nhật vào hệ thống', 'Thành công', {
          timeOut: 2000
        });

        this.formModel.reset();
        this.GetPageList();
        this._modalService.dismissAll(`Close`);
      })
  }

  GetDetail(id: number) {
    this._packageExtendService.detail(id)
      .subscribe(res => {
        this.formModel.patchValue(res);
      })
  }

  ngOnInit(): void {
    this.GetPackageItem();
    this.GetPageList();
  }

}
