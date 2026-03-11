import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { ManagerPackageService } from '../../manager-package/manager-package.service';
import { PageModel } from '../../models/models';
import { CopyrightNoticeService } from './copyright-notice.service';


@Component({
  selector: 'app-copyright-notice',
  templateUrl: './copyright-notice.component.html',
  styleUrls: ['./copyright-notice.component.scss', '../news.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class CopyrightNoticeComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public pagingModel: PageModel = new PageModel();
  public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  public listEditorOffice: Array<[]> = [];
  public isMain = false;

  constructor(
    private _copyrightNoticeService: CopyrightNoticeService,
    private _toastr: ToastrService,
    private _packageService: ManagerPackageService,
  ) {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    this.pageTitle = [{ label: 'Quản lý nội dung gói', path: '/', active: true }];
    this.isMain = JSON.parse(localStorage.getItem("currentUser") || "{}").isAdmin;
  }

  paginate(event: any): void {
    this.pagingModel.page = event;
    this.onGetData();
  }

  onGetData() {
    this._copyrightNoticeService.onGetData(this.pagingModel)
      .subscribe(data => {
        const keyWord = this.pagingModel.keyWord;
        this.pagingModel.result = data.data.result;
        this.pagingModel.keyWord = keyWord;
        this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
        this.pagingModel.totalRecords = data.data.totalItemCount;
      })
  }

  onDeleteCoppyrightNotStrictEqual(item: any) {
    Swal.fire({
      title: 'Xóa nội dung gói',
      text: 'Bạn có muốn xóa nội dung gói ' + item.title,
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
        this.onDelete(item.id);
      }
    });
  }

  onDelete(id: number) {
    this._copyrightNoticeService.deleteNewsPaper(id).subscribe(data => {
      this._toastr.success('Xóa nội dung gói thành công!', 'Thành công', {
        timeOut: 2000
      });
      this.onGetData();
    })
  }

  onGetListEditorOffice() {
    this._packageService.getListOfficeEditor()
      .subscribe(
        data => {
          this.listEditorOffice = data.data
        }
      );
  }

  changeIsNew(e: any, item: any){
    this._copyrightNoticeService.changeIsNew(item.id, e.target.checked)
    .subscribe(res => {
      this._toastr.success('Cập nhật trạng thái thành công!', 'Thành công', {
        timeOut: 2000
      });
    })
  }

  ngOnInit(): void {
    this.onGetData();
    this.onGetListEditorOffice();
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/noi-dung-goi.jpg';
  }
}
