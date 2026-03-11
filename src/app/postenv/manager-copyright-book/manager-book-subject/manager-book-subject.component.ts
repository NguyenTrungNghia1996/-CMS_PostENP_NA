import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { FormService } from 'src/app/core/service/form.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import Swal from 'sweetalert2';
import { PageModel } from '../../models/models';
import { ManagerBookSubjectService } from './manager-book-subject.service';
import { ColumnMode, SelectionType } from "@swimlane/ngx-datatable";
import { CroppedEvent } from 'ngx-photo-editor';
import { environment } from 'src/environments/environment';

@Component({
  selector: "app-manager-book-subject",
  templateUrl: "./manager-book-subject.component.html",
  styleUrls: ["./manager-book-subject.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ManagerBookSubjectComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  pagingModel: PageModel = new PageModel();
  formData: FormGroup;
  isValidate = false;
  lstCategoryItems: any = [];
  lstTypes = [
    { text: 'Tin tức', value: 1 },
    { text: 'Bài viết', value: 2 },
    { text: 'Link', value: 9 }
  ];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  currentImage: string = "";
  imageChangedEvent: any;
  isLoading: boolean = false;
  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  constructor(
    private _subjectService: ManagerBookSubjectService,
    private _formBuilder: FormBuilder,
    private _modalService: NgbModal,
    private _toastrService: ToastrService,
    private _formService: FormService
  ) {
    this.formData = this._formBuilder.group({
      id: [null],
      name: [null, [Validators.required, Validators.maxLength(200)]],
      parentId: [null],
      order: [null, [Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      type: [null, [Validators.required]],
      link: [null, [Validators.maxLength(200)]],
      description: [null, [Validators.maxLength(1054)]],
      banner: [null],
      fileData: [null],
      linkBanner: [null],
      isTop: [false],
      isHome: [false],
    });
    this.pagingModel.pageSize = 100;
    this.pageTitle = [{ label: 'Quản lý thể loại', path: '/copyright-book/subject-book', active: true }];
  }

  get f() {
    return this.formData.controls;
  }

  get f_value() {
    return this.formData.value;
  }

  onGetListSubject() {
    this._subjectService.getListSubject(this.pagingModel)
      .subscribe(data => {
        const keySearch = this.pagingModel.keyWord;
        this.pagingModel.result = data.data.result;
        this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
        this.pagingModel.keyWord = keySearch;
        this.pagingModel.totalRecords = data.data.totalItemCount;
      });
  }

  onGetFormAddOrEditSubject(modal: any, id?: number) {
    if (id) {
      this.onDetailSubject(id);
    }
    this.onGetListItem(id);

    this.formData.reset();
    // this.formData.controls.type.setValue(1);

    this.isValidate = false;
    this.imageChangedEvent = null;
    this._modalService.open(modal, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
  }

  onDeleteSubject(item: any,) {
    Swal.fire({
      title: 'Xóa thể loại ' + item.name, 
      text: 'Bạn có muốn xóa thể loại này?',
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
        this._subjectService.deleteSubject(item.id)
          .subscribe(data => {
            this._toastrService.success('Xóa thể loại thành công!', "Thành công", {
              timeOut: 2000,
            });
            this.onGetListSubject();
          });
      }
    });
  }

  onSubmitAddOrEditSubject() {
    this._formService.onTrimDataForm(this.formData);
    this.isValidate = true;
    if (this.formData.valid) {
      this._subjectService.addOrEditSubject(this.formData.value)
        .subscribe((data) => {
          this._toastrService.success(`${this.f_value.id ? 'Cập nhật' : 'Thêm mới'} thể loại thành công!`, 'Thành công', {
            timeOut: 2000,
          });
          this.onGetListSubject();
          this._modalService.dismissAll('Thành công !');
          this.isValidate = false;
        });
    }
  }

  onDetailSubject(id: number) {
    this._subjectService.detailSubject(id)
      .subscribe(data => {
        this.formData.patchValue(data)
      });
  }

  onPageChange(numberPage: number) {
    this.pagingModel.page = numberPage;
    this.onGetListSubject();
  }

  onGetListItem(id?: number) {
    this._subjectService.getListItemBookCategory(id).subscribe(success => {
      this.lstCategoryItems = success.result;
    })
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

  errorHandler($event: any) {
    $event.target.src = '/assets/images/default/book-cate-banner.png';
  }

  onSelect(event: any) {
    this.imageChangedEvent = event;
  }

  imageCropped(event: CroppedEvent) {
    if (event.file) {
      if (event.file?.size > 5242880) {
        this._toastrService.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
          timeOut: 2000
        });
        return;
      } else {
        this.formData.controls.fileData.setValue(event);
      }
    }

    // this.currentImage = event.base64;
  }

  ngOnInit(): void {
    this.onGetListSubject();
  }
}
