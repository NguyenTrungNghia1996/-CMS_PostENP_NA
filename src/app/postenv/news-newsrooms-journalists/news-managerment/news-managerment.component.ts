import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { PageModelNews, ENUM_SENT_STATUS } from '../../models/news-managerment';
import { NewsNewsroomsJournalistService } from '../news-newsrooms-journalist.service';


@Component({
  selector: 'app-news-managerment',
  templateUrl: './news-managerment.component.html',
  styleUrls: ['./news-managerment.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class NewsManagermentComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  listNews: PageModelNews = new PageModelNews();
  baseApi = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  roles: any = [];
  SENT_STATUS = ENUM_SENT_STATUS;

  constructor(
    private _newsSerice: NewsNewsroomsJournalistService,
    private toastr: ToastrService,
    private router: Router
  ) {
    this.pageTitle = [{ label: 'Tin tức', path: '/', active: true }];

    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    this.roles = user.role;
  }

  onGetListNews() {
    this.listNews.keyWord = this.listNews.keyWord.trim();
    this._newsSerice.getListNews(this.listNews).pipe().subscribe(data => {
      this.listNews.result = data.data.result;
      this.listNews.totalItemCount = data.data.totalItemCount;
      this.listNews.firstItemOnPage = data.data.firstItemOnPage;
    });
  };

  onAddOrEdit(type: number, news: number) {
    if (type === 1) {
      this.router.navigate(['/news-newsroom-journalists/news-managerment/add']).then();
    }
    if (type === 2) {
      this.router.navigate(['/news-newsroom-journalists/news-managerment/update', news]).then();
    }
  }

  onDeleteNews(news: any) {
    Swal.fire({
      title: 'Xóa tin tức',
      text: 'Bạn có muốn xóa tin tức',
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
        this._newsSerice.deleteNews(news.id).pipe(
        ).subscribe(data => {
          this.toastr.success('Xóa tin tức thành công!', 'Thành công', {
            timeOut: 2000
          });
          this.onGetListNews();
        });
      }
    });
  }

  onPageChange(numberPage: number) {
    this.listNews.page = numberPage;
    this.onGetListNews();
  }

  onSetActiveNews(idNews: number, $event: any) {
    this._newsSerice.setActiveNews(idNews, $event.target.checked).subscribe(data => {
      this.toastr.success(data.status ? 'Kích hoạt thành công!' : 'Bỏ kích hoạt thành công!', 'Thành công', {
        timeOut: 2000
      })
    })
  }

  onSetIsHot(idNews: number, $event: any) {
    this._newsSerice.setHotNews(idNews, $event.target.checked).subscribe(data => {
      this.toastr.success(data.status ? 'Thêm mới tin tức nổi bật thành công!' : 'Xóa tin tức nổi bật thành công!', 'Thành công', {
        timeOut: 2000
      })
    })
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/NewsDefault.jpg';
  }

  funcConfirm(type: number, id: number) {
    let objConfirm = { title: '', text: '' };
    switch (type) {
      case this.SENT_STATUS.PV_CHUA_GUI:
        objConfirm = {
          title: 'Gửi tin bài',
          text: 'Bạn có muốn gửi tin bài lên biên tập viên?',
        };
        break;
      case this.SENT_STATUS.BTV_DA_DUYET:
      case this.SENT_STATUS.THU_KY_DA_DUYET:
        objConfirm = {
          title: 'Gửi tin bài',
          text: 'Bạn có muốn gửi tin bài này?',
        };
        break;
      case this.SENT_STATUS.PV_DA_GUI:
      case this.SENT_STATUS.BTV_DA_GUI:
        objConfirm = {
          title: 'Duyệt tin bài',
          text: 'Bạn có chắc chắn muốn duyệt tin bài này?',
        };
        break;
      case this.SENT_STATUS.THU_KY_DA_GUI:
      case this.SENT_STATUS.NGUNG_XUAT_BAN:
        objConfirm = {
          title: 'Xuất bản tin bài',
          text: 'Bạn có chắc chắn muốn xuất bản tin bài này?',
        };
        break;
      case this.SENT_STATUS.DA_XUAT_BAN:
        objConfirm = {
          title: 'Ngừng xuất bản tin bài',
          text: 'Bạn có chắc chắn muốn ngừng xuất bản tin bài này?',
        };
        break;
    }

    Swal.fire({
      title: objConfirm.title,
      text: objConfirm.text,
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
        switch (type) {
          case this.SENT_STATUS.PV_CHUA_GUI:
            this.PV_Send_to_BTV(id);
            break;
          case this.SENT_STATUS.BTV_DA_DUYET:
            this.BTV_Send_To_Thu_Ky(id);
            break;
          case this.SENT_STATUS.THU_KY_DA_DUYET:
            this.Thu_Ky_Send_To_TBT(id);
            break;
          case this.SENT_STATUS.PV_DA_GUI:
            this.BTV_Duyet_Tin(id);
            break;
          case this.SENT_STATUS.BTV_DA_GUI:
            this.Thu_Ky_Duyet_Tin(id);
            break;
          case this.SENT_STATUS.THU_KY_DA_GUI:
          case this.SENT_STATUS.NGUNG_XUAT_BAN:
            this.TBT_Xuat_Ban(id);
            break;
          case this.SENT_STATUS.DA_XUAT_BAN:
            this.TBT_Ngung_Xuat_Ban(id);
            break;
        }
      }
    });
  }

  /**
   * Phóng viên gửi tin bài lên biên tập viên
   * @param id Id tin bài
   */
  private PV_Send_to_BTV(id: number) {
    this._newsSerice.PV_Send_To_BTV(id)
      .subscribe(data => {
        this.toastr.success('Gửi thành công!', 'Thành công', {
          timeOut: 2000
        });
        this.onGetListNews();
      });
  }

  /**
   * Biên tập viên gửi tin bài lên Thư ký
   * @param id Id của tin bài
   */
  private BTV_Send_To_Thu_Ky(id: number) {
    this._newsSerice.BTV_Send_To_Thu_Ky(id)
      .subscribe(data => {
        this.toastr.success('Gửi thành công!', 'Thành công', {
          timeOut: 2000
        });
        this.onGetListNews();
      });
  }

  /**
   * Thư ký gửi tin bài lên tổng biên tập
   * @param id Id tin bài
   */
  private Thu_Ky_Send_To_TBT(id: number) {
    this._newsSerice.Thu_Ky_Send_To_TBT(id)
      .subscribe(data => {
        this.toastr.success('Gửi thành công!', 'Thành công', {
          timeOut: 2000
        });
        this.onGetListNews();
      });
  }

  /**
   * BTV duyệt tin bài do phóng viên gửi lên
   * @param id Id tin bài
   */
  private BTV_Duyet_Tin(id: number) {
    this._newsSerice.BTV_Duyet_Tin(id)
      .subscribe(data => {
        this.toastr.success('Duyệt tin bài thành công!', 'Thành công', {
          timeOut: 2000
        });
        this.onGetListNews();
      });
  }

  /**
   * Thư ký duyệt tin bài do biên tập viên gửi lên
   * @param id Id tin bài
   */
  private Thu_Ky_Duyet_Tin(id: number) {
    this._newsSerice.Thu_Ky_Duyet_Tin(id)
      .subscribe(data => {
        this.toastr.success('Duyệt tin bài thành công!', 'Thành công', {
          timeOut: 2000
        });
        this.onGetListNews();
      });
  }

  /**
   * Tổng biên tập xuất bản tin bài
   * @param id Id tin bài
   */
  private TBT_Xuat_Ban(id: number) {
    this._newsSerice.TBT_Xuat_Ban(id)
      .subscribe(data => {
        this.toastr.success('Xuất bản thành công!', 'Thành công', {
          timeOut: 2000
        });
        this.onGetListNews();
      });
  }

  /**
   * Tổng biên tập ngừng xuất bản tin bài
   * @param id Id tin bài
   */
  private TBT_Ngung_Xuat_Ban(id: number) {
    this._newsSerice.TBT_Ngung_Xuat_Ban(id)
      .subscribe(data => {
        this.toastr.success('Ngừng xuất bản thành công!', 'Thành công', {
          timeOut: 2000
        });
        this.onGetListNews();
      });
  }

  funcRefuse(type: number, id: number) {
    Swal.fire({
      input: 'textarea',
      inputPlaceholder: 'Vui lòng nhập lí do từ chối',
      inputAutoTrim: true,
      preConfirm: (value) => { if (!value) { Swal.showValidationMessage('Lý do không được bỏ trống!') } },
      title: 'Từ chối duyệt',
      text: `Bạn chắc chắn muốn từ chối duyệt tin bài này?`,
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
    }).then((result: any) => {
      if (result.isConfirmed) {
        switch (type) {
          case this.SENT_STATUS.PV_DA_GUI:
            this.BTV_Tu_Choi(id, result.value);
            break;
          case this.SENT_STATUS.BTV_DA_GUI:
            this.Thu_Ky_Tu_Choi(id, result.value);
            break;
        }

        this.onGetListNews();
      }
    });
  }

  private BTV_Tu_Choi(id: number, reason: string) {
    this._newsSerice.BTV_Tu_Choi(id, reason)
      .subscribe(data => {
        this.toastr.success('Từ chối tin bài thành công!', 'Thành công', {
          timeOut: 2000
        });
      });
  }

  private Thu_Ky_Tu_Choi(id: number, reason: string) {
    this._newsSerice.Thu_Ky_Tu_Choi(id, reason)
      .subscribe(data => {
        this.toastr.success('Từ chối tin bài thành công!', 'Thành công', {
          timeOut: 2000
        });
      });
  }

  ngOnInit(): void {
    this.onGetListNews();
  }
}
