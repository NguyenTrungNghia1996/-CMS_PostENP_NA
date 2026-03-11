import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/internal/operators/finalize';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { PageModel } from '../../models/models';
import { NotificationModel } from '../../models/notification';
import { AdvertisementService } from './advertisement.service';

@Component({
  selector: 'app-adv',
  templateUrl: './advertisement.component.html',
  styleUrls: ['./advertisement.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class AdvertisementComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public modelNotification: NotificationModel = new NotificationModel();
  public listAds: PageModel = new PageModel();
  public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  constructor(
    private _adsService: AdvertisementService,
    private _toastr: ToastrService,
    private _router: Router,
  ) {
    this.pageTitle = [{ label: 'Quảng cáo', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetListAds();

  }

  onPageChange(numberPage: number) {
    this.listAds.page = numberPage;
    this.onGetListAds();
  }

  onGetListAds() {
    this._adsService.getListAds(this.listAds).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        const keyWord = this.listAds.keyWord;
        this.listAds = data.data;
        this.listAds.keyWord = keyWord;
        this.listAds.totalRecords = data.data.totalItemCount;
        this.listAds.page = data.data.pageNumber;
      }
    );
  }


  onConfirmDeleteById(item: any) {
    Swal.fire({
      title: 'Xóa quảng cáo',
      text: 'Bạn có muốn xóa quảng cáo ' + item.title,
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
        this.onDeleteAds(item.id)
      }
    });
  }

  onDeleteAds(id: number) {
    this._adsService.deleteAdvertisement(id).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this._toastr.success('Xóa quảng cáo thành công!', 'Thành công', {
          timeOut: 2000,
        });
        this.onGetListAds();
      }
    );
  }

  onRedirectPageAddOrEdit(id: number) {
    if (id > 0) {
      this._router.navigate(['setting/advertisement/update', id]).then();
    } else {
      this._router.navigate(['setting/advertisement/add']).then();
    }
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/quang-cao.jpg';
  }
}
