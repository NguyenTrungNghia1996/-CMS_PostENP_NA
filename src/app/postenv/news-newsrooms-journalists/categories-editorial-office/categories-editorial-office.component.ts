import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { FormService } from 'src/app/core/service/form.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import Swal from 'sweetalert2';
import { CategoryEditorialOffice, PageModel } from '../../models/category-editorial-office';
import { NewsNewsroomsJournalistService } from '../news-newsrooms-journalist.service';

@Component({
  selector: 'app-categories-editorial-office',
  templateUrl: './categories-editorial-office.component.html',
  styleUrls: ['./categories-editorial-office.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class CategoriesEditorialOfficeComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public listCategoriesEditorialOffice: PageModel = new PageModel();
  public formData: FormGroup;
  public isValidate: boolean = false;
  public idcate: any = null;
  constructor(
    private _apiService: NewsNewsroomsJournalistService,
    private _ngbModal: NgbModal,
    private _formBuilder: FormBuilder,
    private _toastr: ToastrService,
    private _formService: FormService
  ) {
    this.pageTitle = [{ label: 'Thể loại tòa soạn', path: '/', active: true }];
    this.formData = this._formBuilder.group({
      id: [this.idcate],
      name: ['', [Validators.required, Validators.maxLength(255), Validators.minLength(2)]],
      description: ['', [Validators.maxLength(255)]]
    })
  }

  ngOnInit(): void {
    this.onGetListCategoryEditorial();
  }

  onGetFormAddOrEdit(content: any, idCategory: any) {
    this.idcate = idCategory;
    this.formData.reset();
    this.isValidate = false;
    if (idCategory > 0) {
      this._apiService.getDetailCategoryEditorialOffice(idCategory).subscribe(success => {
        this.formData.patchValue(success.data);
      })
    }
    this._ngbModal.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
  }

  onAddOrEdit() {
    this._formService.onTrimDataForm(this.formData);
    this.isValidate = true;
    if (this.formData.valid) {
      if (this.idcate) {
        this.formData.value.id = this.idcate;
      }
      this._apiService.addOrEditCategoryEditorialOffice(this.formData.value).subscribe(success => {
        this._toastr.success(this.idcate ? 'Cập nhật thể loại tòa soạn' : 'Thêm mới thể loại tòa soạn', 'Thành công', {
          timeOut: 2000,
        });
        this.onGetListCategoryEditorial();
        this._ngbModal.dismissAll();
      })
    }
  }


  onComfirmDeleteCategory(item: any) {
    Swal.fire({
      title: 'Xóa thể loại tòa soạn',
      text: 'Bạn có muốn xóa thể loại tòa soạn',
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
        this._apiService.deleteCategoryEditorialOffice(item.id).pipe().subscribe(data => {
          this._toastr.success('Xóa thể loại tòa soạn thành công!', 'Thành công', {
            timeOut: 2000,
          });
          this.onGetListCategoryEditorial();
        })
      }
    })
  }

  onPageChange(numberPage: number) {
    this.listCategoriesEditorialOffice.pageNumber = numberPage;
    this.onGetListCategoryEditorial();
  }

  onGetListCategoryEditorial() {
    this.listCategoriesEditorialOffice.keyWord = this.listCategoriesEditorialOffice.keyWord.trim();
    this._apiService.getListCategoryEditorialOffice(this.listCategoriesEditorialOffice).subscribe(success => {
      this.listCategoriesEditorialOffice.result = success.data.result;
      this.listCategoriesEditorialOffice.firstItemOnPage = success.data.firstItemOnPage;
      this.listCategoriesEditorialOffice.totalItemCount = success.data.totalItemCount;
    });
  }

  get f() {
    return this.formData.controls;
  }

}
