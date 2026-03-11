import { ChangeDetectorRef, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { ProfileAccountService } from './profile-account.service';
import { finalize } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { EventService } from 'src/app/core/service/event.service';
import { LayoutEventType } from 'src/app/core/constants/events';
import { LEFT_SIDEBAR_TYPE_CONDENSED } from 'src/app/layout/shared/config/layout.model';

@Component({
  selector: 'app-profile-account',
  templateUrl: './profile-account.component.html',
  styleUrls: ['./profile-account.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ProfileAccountComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public resetImage: string = '';
  public dataUserDetail: any;
  public user: any = {
    username: '',
    fullName: '',
    phone: '',
    email: '',
    editorialOfficeName: '',
    image: '',
  };
  public imageDetail: any;
  public showImage: boolean = false;
  private fileData: any;
  public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  public i18n: any;
  public activeTabId: number = 1;
  constructor(
    private _profileAccountService: ProfileAccountService,
    private _toastr: ToastrService,
    private _changeDetectorRef: ChangeDetectorRef,
    private eventService: EventService,
  ) {
    this.eventService.broadcast(LayoutEventType.CHANGE_LEFT_SIDEBAR_TYPE, LEFT_SIDEBAR_TYPE_CONDENSED);
    this.pageTitle = [{ label: 'Thông tin cá nhân', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetDetailUser();


    setTimeout(() => {
        window.scrollTo(0, 0);
      }, 500);
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/avatar.jpg';
  }
  onGetDetailUser() {
    this._profileAccountService.getDetailUser().pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.user = data;
        if (data.birthDay) {
          const arrDate = data.birthDay.split('/');
          const objectDate = {
            day: parseInt(arrDate[0]),
            month: parseInt(arrDate[1]),
            year: parseInt(arrDate[2]),
          }
          data.birthDay = objectDate;
        }
        this.dataUserDetail = data;
        this.imageDetail = this.baseUrl + data.image;
      }
    );
  }

  onFileProgress(event: any,) {
    this.showImage = true;
    const mimeType = event.target.files[0].type;
    if (event.target.files && event.target.files[0]) {
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event) => {
        this.imageDetail = event.target?.result;
        this._changeDetectorRef.detectChanges();
      };
    }
    if (mimeType.match(/image\/*/) == null) {
      this._toastr.error('File tải lên không đúng định dạng!', 'Lỗi', {
        timeOut: 2000
      });
      this.showImage = false;
      this.onGetDetailUser();
      return;
    }
    const sizeInBytes: number = event.target.files[0].size;
    if (sizeInBytes > 5242880) {
      this._toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
        timeOut: 2000
      });
      this.showImage = false;
      this.onGetDetailUser();
      return
    }
    this.fileData = event.target.files[0];
  }

  onRemoveImage() {
    if (this.user.image) {
      this.imageDetail = this.baseUrl + this.user.image;
    } else {
      this.imageDetail = '';
    }
    this.resetImage = '';
    this.showImage = false;

  }
  onSaveImage() {
    this._profileAccountService.changeImageUser(this.fileData).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this._toastr.success('Thay đổi ảnh thành công', 'Thành công', {
          timeOut: 2000
        });
        this.showImage = false;
        this.onGetDetailUser();
      }
    );
  }

}
