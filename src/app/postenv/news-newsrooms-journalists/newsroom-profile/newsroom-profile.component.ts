import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { PageModel } from '../../models/editor-office.model';
import { TidingsEditorialService } from './newsroom-profile.service';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-newsroom-profile',
  templateUrl: './newsroom-profile.component.html',
  styleUrls: ['./newsroom-profile.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class NewsroomProfileComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public listEditorialOffice: PageModel = new PageModel();
  public baseApi = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  constructor(
    private _router: Router,
    private toastr: ToastrService,
    private _tidingsEditorialService: TidingsEditorialService,
  ) { 
    this.pageTitle = [{ label: 'Tòa soạn', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetListNews();
  }


  onGetListNews() {
    this.listEditorialOffice.keyWord = this.listEditorialOffice.keyWord.trim();
    this._tidingsEditorialService.getListTidingsEditorial(this.listEditorialOffice).pipe().subscribe(data => {
      this.listEditorialOffice.result = data.data.result;
      this.listEditorialOffice.totalItemCount = data.data.totalItemCount;
      this.listEditorialOffice.firstItemOnPage = data.data.firstItemOnPage;
    });
  };


  onAddOrEdit(id: any) {
    if (!id) {
      this._router.navigate(["news-newsroom-journalists/newsroom-profile/add"]).then();
    } else {
      this._router.navigate(["news-newsroom-journalists/newsroom-profile/update", id]).then();
    }
  }

  onDeleteEditorialOffice(item: any) {
    Swal.fire({
      title: 'Xóa tòa soạn',
      text: 'Bạn có muốn xóa tòa soạn',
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
        this._tidingsEditorialService.deleteTidingsEditorial(item.id).pipe(
        ).subscribe(data => {
          this.toastr.success('Xóa tòa soạn thành công!', 'Thành công', {
            timeOut: 2000
          });
          this.onGetListNews();
        });
      }
    });
  }

  onPageChange(numberPage: number) {
    this.listEditorialOffice.pageNumber = numberPage;
    this.onGetListNews();
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/NewsDefault.jpg';
  }
}
