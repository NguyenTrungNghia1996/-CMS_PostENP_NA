import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { RoleService } from './role.service';
import { finalize, retry } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { PageModel } from './role.model';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';

@Component({
  selector: 'app-role',
  templateUrl: './role.component.html',
  styleUrls: ['./role.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class RoleComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  public listDataRole: PageModel = new PageModel();
  constructor(
    private roleService: RoleService,
    private _router: Router,
    private toastr: ToastrService,
  ) {
    this.pageTitle = [{ label: 'Nhóm quyền', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetListRole();
  }
  onGetListRole() {
    this.roleService.getListRole(this.listDataRole).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        const keySearch = this.listDataRole.keyWord;
        this.listDataRole = data.data;
        this.listDataRole.keyWord = keySearch;
      }
    );
  }
  onPageChange(numberPage: number) {
    this.listDataRole.pageNumber = numberPage;
    this.onGetListRole();
  }
  onUpdateRole(item: any) {
    this._router.navigate(['/system/role/update/', item.id])
  }
  onDeleteRoleConfirm(item: any) {
    Swal.fire({
      title: 'Xóa nhóm quyền',
      text: 'Bạn có muốn xóa nhóm quyền',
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
        this.onDeleteRole(item.id)
      }
    });
  }
  onDeleteRole(id: number) {
    this.roleService.deleteRole(id).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.toastr.success('Xóa nhóm quyền thành công', 'Thành công', {
          timeOut: 2000,
        });
        this.onGetListRole();
      }
    );
  }


}
