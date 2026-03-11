import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { NewsNewsroomsJournalistService } from '../news-newsrooms-journalist.service';

@Component({
  selector: 'app-video',
  templateUrl: './video.component.html',
  styleUrls: ['./video.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class VideoComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  lstVideo: any = {
    pageSize: 10,
    pageNumber: 1,
    result: [],
    totalItemCount: 0,
    firstItemOnPage: 1,
    pageCount: 0
  };
  baseApi = environment.apiUrl.replace('/api', '');
  srcImageDefaultVideo = '/assets/images/play-outline.png';

  constructor(
    private _apiService: NewsNewsroomsJournalistService,
    private _router: Router,
    private _toastr: ToastrService
  ) {
    this.pageTitle = [{ label: 'Video', path: '/', active: true }];
  }

  onAddOrEdit(type: any, videoId?: any) {
    if (!type) {
      this._router.navigate(['/news-newsroom-journalists/video/add']);
    } else {
      this._router.navigate(['/news-newsroom-journalists/video/update', videoId]);
    }
  }
  errorHandler($event: any) {
    $event.target.src = "/assets/images/default-thumbnail.jpg";
  }
  onGetLstVideo() {
    this._apiService.getLstVideoData(this.lstVideo).subscribe(success => {
      this.lstVideo = success.data;
    })
  }
  onDeleteVideo(item: any) {
    Swal.fire({
      title: 'Xóa video',
      text: 'Bạn có muốn xóa video',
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
        this._apiService.deleteVideoData(item.id).pipe(
        ).subscribe(() => {
          this._toastr.success('Xóa video thành công!', 'Thành công', {
            timeOut: 2000
          });
          this.onGetLstVideo();
        })
      }
    });
  }
  onPageChange(page: any) {
    this.lstVideo.pageNumber = page;
    this.onGetLstVideo();
  }

  onChangeStatusIsHot(videoId: number, statusIsHot: any) {
    this._apiService.changeIsHotVideo(videoId, statusIsHot).subscribe(success => {
      this._toastr.success('Video đã trở thành video nổi bật', 'Thành công');
      this.onGetLstVideo();
    })
  };

  ngOnInit(): void {
    this.onGetLstVideo();
  }

}
