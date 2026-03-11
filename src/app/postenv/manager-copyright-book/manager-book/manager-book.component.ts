import { Component, OnInit, ViewChild, ViewEncapsulation } from "@angular/core";
import { Router } from "@angular/router";
import { finalize } from "rxjs/operators";
import { BreadcrumbItem } from "src/app/shared/page-title/page-title/page-title.model";
import { ManagerCopyrightBookService } from "../manager-copyright-book.service";
import { environment } from "src/environments/environment";
import Swal from "sweetalert2";
import { ToastrService } from "ngx-toastr";
import { BookPageModel } from "../../models/book";
import { ManagerBookService } from "./manager-book.service";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { PageModel } from "../../models/models";
import { NgImageSliderComponent } from "ng-image-slider";

@Component({
  selector: "app-manager-book",
  templateUrl: "./manager-book.component.html",
  styleUrls: ["./manager-book.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ManagerBookComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  bookList: BookPageModel = new BookPageModel();
  listAuthor: Array<[]> = [];
  listPublisher: Array<[]> = [];
  listSubject: Array<[]> = [];
  reviewBookList: PageModel = new PageModel();
  bookId: number = 0;
  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  @ViewChild("nav") slider: NgImageSliderComponent | undefined;
  imageObject: Array<object> = [{
    image: ``,
    thumbImage: ``,
  }];

  constructor(
    private _bookService: ManagerCopyrightBookService,
    private _router: Router,
    private _toastr: ToastrService,
    private _managerBookService: ManagerBookService,
    private _modalService: NgbModal,
    private _toastrService: ToastrService
  ) {
    this.reviewBookList.pageSize = 5;
    this.pageTitle = [{ label: "Quản lý sách", path: "/", active: true }];
  }

  getListBook(): void {
    this.bookList.keyWord = this.bookList.keyWord.trim();
    this._bookService
      .getListBook(this.bookList)
      .pipe(finalize(() => {}))
      .subscribe((data) => {
        const keySearch = this.bookList.keyWord;
        this.bookList.result = data.data.result;
        this.bookList.keyWord = keySearch;
        this.bookList.firstItemOnPage = data.data.firstItemOnPage;
        this.bookList.totalItemCount = data.data.totalItemCount;
      });
  }

  onRedirectAddOrEditBook(id: any) {
    if (!id) {
      this._router.navigate(["copyright-book/manager-book/add"]).then();
    } else {
      this._router.navigate(["copyright-book/manager-book/update", id]).then();
    }
  }

  getListAuthor() {
    this._bookService
      .getListAuthor()
      .pipe(finalize(() => {}))
      .subscribe((data) => {
        this.listAuthor = data.data;
      });
  }

  getListPublisher() {
    this._bookService
      .getListPublisher()
      .pipe(finalize(() => {}))
      .subscribe((data) => {
        this.listPublisher = data.data;
      });
  }

  getListSubject() {
    this._bookService
      .getListSubject()
      .pipe(finalize(() => {}))
      .subscribe((data) => {
        this.listSubject = data.data;
      });
  }

  onDeleteBookConfirm(item: any) {
    Swal.fire({
      title: "Xóa sách",
      text: "Bạn có muốn xóa sách " + item.name,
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
        this.onDeleteBook(item.id);
      }
    });
  }

  onDeleteBook(id: number) {
    this._bookService
      .deleteById(id)
      .pipe(finalize(() => {}))
      .subscribe((data) => {
        this._toastr.success("Xóa sách bản quyền thành công", "Thành công", {
          timeOut: 3000,
        });
        this.getListBook();
      });
  }

  onSetHot(e: any, id: number) {
    this._managerBookService
      .setHot(id, e.target.checked)
      .subscribe((result) => {
        this._toastr.success("Cập nhật thành công", "Thành công", {
          timeOut: 2000,
        });
      });
  }

  onSetNew(e: any, id: number) {
    this._managerBookService
      .setNew(id, e.target.checked)
      .subscribe((result) => {
        this._toastr.success("Cập nhật thành công", "Thành công", {
          timeOut: 2000,
        });
      });
  }

  paginate(numberPage: number): void {
    this.bookList.pageNumber = numberPage;
    this.getListBook();
  }

  onGetBookReviewById(modal: any, id: number) {
    this.onGetBookReviewData(id);
    this._modalService.open(modal, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    });
  }

  onGetBookReviewData(id: number) {
    this._managerBookService
      .getBookListReviewById(id, this.reviewBookList)
      .subscribe((data) => {
        this.reviewBookList = data.data;
        this.bookId = id;
      });
  }

  onDeleteBookReview(item: any) {
    Swal.fire({
      title: "Xóa đánh giá",
      text: "Bạn có muốn xóa đánh giá này?",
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
        this.onDelete(item.id, item.bookId);
      }
    });
  }

  onDelete(id: number, bookId: number) {
    this._managerBookService.deleteBookReview(id).subscribe((data) => {
      this._toastrService.success("Xóa đánh giá thành công!", "Thành công", {
        timeOut: 2000,
      });
      this.onGetBookReviewData(bookId);
    });
  }

  onPageChange(numberPage: number) {
    this.reviewBookList.pageNumber = numberPage;
    this.onGetBookReviewData(this.bookId);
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

  errorHandlerAvatar($event: any) {
    $event.target.src = '/assets/images/default-loading-image.png';
  }

  errorHandlerImg($event: any) {
    $event.target.src = '../../../../assets/images/default/default-image.jpeg';
  }

  ngOnInit(): void {
    this.getListBook();
    this.getListAuthor();
    this.getListPublisher();
    this.getListSubject();
  }
}
