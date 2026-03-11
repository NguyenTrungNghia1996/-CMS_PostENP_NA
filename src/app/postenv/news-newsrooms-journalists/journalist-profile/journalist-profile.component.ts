import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { CroppedEvent } from "ngx-photo-editor";
import { ToastrService } from 'ngx-toastr';
import { JournalistProfileModel, PageModelJournalistProfile } from '../../models/journalist-profile';
import { Router } from '@angular/router';
import { NewsNewsroomsJournalistService } from '../news-newsrooms-journalist.service';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-journalist-profile',
  templateUrl: './journalist-profile.component.html',
  styleUrls: ['./journalist-profile.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class JournalistProfileComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public isUpdate: boolean = false;
  public listJournalist: PageModelJournalistProfile = new PageModelJournalistProfile();
  public baseApi = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private _newsNewsroomsJournalistService: NewsNewsroomsJournalistService

  ) {
    this.pageTitle = [{ label: 'Profile nhà báo', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetListJournalist();
  }

  onRedirectAddOrEdit(idJournalist: number) {
    if (idJournalist < 0) {
      this.isUpdate = false;
      this.router.navigate(['/news-newsroom-journalists/journalist-profile/add']).then();
    } else {
      this.router.navigate(['/news-newsroom-journalists/journalist-profile/update', idJournalist]).then();
    }
  }

  onGetListJournalist() {
    this.listJournalist.keyWord = this.listJournalist.keyWord.trim();
    this._newsNewsroomsJournalistService.getListJounarlist(this.listJournalist).pipe().subscribe(data => {
      this.listJournalist.result = data.data.result;
      this.listJournalist.firstItemOnPage = data.data.firstItemOnPage;
      this.listJournalist.totalItemCount = data.data.totalItemCount;
    })
  }

  onPageChange(numberPage: number) {
    this.listJournalist.page = numberPage;
    this.onGetListJournalist();
  }

  onDeleteJournalist(item: any) {
    Swal.fire({
      title: 'Xóa profile nhà báo',
      text: 'Bạn có muốn xóa profile nhà báo',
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
        this._newsNewsroomsJournalistService.deleteJournalist(item.id).pipe().subscribe(data => {
          this.toastr.success('Xóa profile nhà báo thành công!', 'Thành công', {
            timeOut: 2000,
          });
          this.onGetListJournalist();
        })
      }
    })
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/nha-bao.png';
  }

}
