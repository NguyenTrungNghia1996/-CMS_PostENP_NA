import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { PageModel } from '../../models/models';
import { ManagerBookCommentRateService } from './manager-book-comment-rate.service';
import { NgImageSliderComponent } from "ng-image-slider";


@Component({
  selector: 'app-manager-book-comment-rate',
  templateUrl: './manager-book-comment-rate.component.html',
  styleUrls: ['./manager-book-comment-rate.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ManagerBookCommentRateComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  public bookReviewList: PageModel = new PageModel();
  detailReview: any;
  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  @ViewChild("nav") slider: NgImageSliderComponent | undefined;
  imageObject: Array<object> = [{
    image: ``,
    thumbImage: ``,
  }];

  constructor(
    private _bookReviewService: ManagerBookCommentRateService,
    private _toastrService: ToastrService,
    private _modalService: NgbModal
  ) {
    this.pageTitle = [{ label: 'Quản lý bình luận, đánh giá', path: '/', active: true }];
  }

  onGetBookReviewList() {
    this.bookReviewList.keyWord = this.bookReviewList.keyWord.trim();
    this._bookReviewService.getBookReviewList(this.bookReviewList)  
      .pipe(finalize(() => { }))
      .subscribe((data) => {
        const keySearch = this.bookReviewList.keyWord;
        this.bookReviewList = data.data;
        this.bookReviewList.keyWord = keySearch;
      })
  }

  onGetBookReviewDetail(modal: any, id: number) {
    this._bookReviewService.getBookReviewDetail(id).subscribe((data) => {
      this._modalService.open(modal, {
        ariaLabelledBy: "modal-basic-title",
        size: "lg",
      });
      this.detailReview = data.data;
    })
  }

  onDelete(id: number) {
    this._bookReviewService.deleteBookReview(id).subscribe((data) => {
      this._toastrService.success("Xóa đánh giá thành công!", "Thành công", {
        timeOut: 2000,
      });
      this.onGetBookReviewList();
    });
  }

  onDeleteBookReview(item: any) {
    Swal.fire({
      title: "Xóa đánh giá",
      text: "Bạn có muốn xóa đánh giá của khách hàng " + item.fullName + "?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Hủy bỏ",
      confirmButtonText: "Đồng ý",
      customClass: {
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-danger ml-1",
      },
    }).then((result: { isConfirmed: any }) => {
      if (result.isConfirmed) {
        this.onDelete(item.id);
      }
    });
  }

  onPageChange(numberPage: number) {
    this.bookReviewList.pageNumber = numberPage;
    this.onGetBookReviewList();
  }

  onShowPopup(image: any, i: number) {
    this.onConvertToObject(image);
    if (this.slider) {
      this.slider.ngOnInit();
      this.slider.imageOnClick(i);
    }
  }

  onConvertToObject(images: any) {
    this.imageObject = [];
    for (let i = 0; i < images.length; i++) {
      this.imageObject.push({
        image: `${this.baseUrl}${images[i]}`,
        thumbImage: `${this.baseUrl}${images[i]}`,
      });
    }
  }

  errorHandlerImg($event: any) {
    $event.target.src = '/assets/images/default/default-image.jpeg';
  }

  ngOnInit(): void {
    this.onGetBookReviewList();
  }

}
