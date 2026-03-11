import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { finalize, retry } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { RoleService } from '../role.service';
import { PageModel } from '../../account/account.model';
import { AccountService } from '../../account/account.serice';
import { ToastrService } from 'ngx-toastr';
import { RoleModel } from '../role.model';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';

@Component({
  selector: 'app-add-or-edit-role',
  templateUrl: './add-or-edit-role.component.html',
  styleUrls: ['./add-or-edit-role.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class AddOrEditRoleComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  modelRole: RoleModel = new RoleModel();
  listMenu: Array<any> = [];
  isUpdate: boolean = false;
  private idRole: number = -1;
  listUser: PageModel = new PageModel();
  loading: boolean = false;
  listItemUser: Array<any> = [];
  userId: number = -1;
  idSelect: number = -1;
  page: number = 1;
  pageSize: number = 6;
  lstProvice: any = [];
  lstDistrict: any = [];
  lstWard: any = [];

  constructor(
    private roleService: RoleService,
    private _router: Router,
    private _route: ActivatedRoute,
    private _accountService: AccountService,
    private toastr: ToastrService,
    private _roleService: RoleService
  ) {
    this._route.params.subscribe(params => {
      this.idRole = params['id'];
    });
    this.pageTitle = [{ label: 'Quản lý nhóm quyền', path: '/system/role' }, { label: this.idRole ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetListMenu();
    this.onGetDataProvice();
    this.onGelistUsers(null);
    if (this.idRole > 0) {
      this.onGetDetailRole();
      this.isUpdate = true;
    };
  }
  onGetListMenu() {
    this.roleService.onGetPermission().pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.listMenu = data.data;
        this.listMenu.forEach(x => {
          return x.label = x.label.replaceAll('-', '')
        })
      }
    );
  }
  onGelistUsers($event: any) {
    this.loading = true;
    if ($event) {
      if ($event.term) {
        this.listUser.keyWord = $event.term;
      } else {
        this.listUser.keyWord = '';
      }
    }
    if (this.listUser.pageNumber < this.listUser.pageCount) {
      this.listUser.pageNumber++;
      this._accountService.getListUser(this.listUser)
        .pipe()
        .subscribe(
          data => {
            this.listUser.pageCount = data.pageCount;
            this.listUser.result = this.listUser.result.concat(data.result);
            this.listUser.result.forEach((x: { username: string; fullName: string; fullNameUserName: string; }) => {
              x.username = x.username.trim()
              if (x.fullName && x.username) {
                x.fullNameUserName = x.username + ' - ' + x.fullName;
              }
              if (x.username && !x.fullName) {
                x.fullNameUserName = x.username
              }
              if (!x.username && x.fullName) {
                x.fullNameUserName = x.fullName
              }
            })
            this.loading = false;
          }
        );
    } else {
      this.loading = false;
    }
  }
  onGetUserInTable(item: any) {
    if (this.userId != null) {
      if (this.modelRole.userIds.includes(item.id)) {
        this.toastr.error('Tên tài khoản đã tồn tại!', 'Lỗi', {
          timeOut: 2000,
        });
      } else {
        this.listItemUser.push(item)
        this.modelRole.userIds.push(item.id)
      }
    }
  }
  onSelectMenu(item: any) {
    if (this.idSelect === item.id) {
      this.idSelect = -1
    } else {
      this.idSelect = item.id
    }
  }
  onTakeIdMenu(e: any, type: number, item: any) {
    var checkbox = e.target;
    if (type === 1) {
      if (checkbox.checked === true) {
        this.modelRole.menuIds.push(parseInt(checkbox.value));
        item.permissions.forEach((x: { id: any; }) => {
          this.modelRole.permissionIds.push(x.id)
        })
      } else {
        var index = this.modelRole.menuIds.indexOf(parseInt(checkbox.value));
        if (index !== -1) {
          this.modelRole.menuIds.splice(index, 1);
        }
        const checkedId = parseInt(checkbox.value)
        item.permissions.filter((x: { menuId: any; id: any; }) => {
          if (checkedId === x.menuId) {
            var indexPermis = this.modelRole.permissionIds.indexOf(x.id);
            if (indexPermis !== -1) {
              this.modelRole.permissionIds.splice(indexPermis, 1);
            }
          }
        })
      }
    }
    if (type === 2) {
      if (checkbox.checked === true) {
        this.modelRole.permissionIds.push(parseInt(checkbox.value));
        if (this.modelRole.permissionIds.length > 0) {
          this.modelRole.menuIds.push(item.menuId);
          this.modelRole.menuIds = Array.from(new Set(this.modelRole.menuIds))
        }
      } else {
        var index = this.modelRole.permissionIds.indexOf(parseInt(checkbox.value));

        if (index !== -1) {
          this.modelRole.permissionIds.splice(index, 1);
        }
      }
    }
  }

  onTabChange(type: number,) {
    if (type === 1) {
      this.modelRole.menuIds.forEach((x: { id: number; }) => {
        this.fnCheckMenu(x.id)
      })
      this.modelRole.permissionIds.forEach((p: { id: number; }) => {
        this.fnCheckPermision(p.id)
      })
    }
  }

  fnCheckMenu(id: number) {
    if (this.modelRole.menuIds.indexOf(id) !== -1) {
      return true;
    }
    return false;
  }

  fnCheckPermision(id: number) {
    if (this.modelRole.permissionIds.indexOf(id) !== -1) {
      return true;
    }
    return false;
  }

  onDeleteItemTable(item: any) {
    var index = this.listItemUser.indexOf(item);
    if (index !== -1) {
      this.listItemUser.splice(index, 1);
      this.modelRole.userIds.splice(index, 1);
    }
  }

  onAddRole() {
    this.modelRole.name = this.modelRole.name.replace(/\s/g, '');
    if (!this.modelRole.name) {
      this.toastr.error('Tên vai trò không được để trống!', 'Lỗi', {
        timeOut: 2000,
      });
      return
    }
    this.roleService.addOrEditRole(this.modelRole).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.toastr.success('Thêm mới nhóm quyền thành công!', 'Thành công', {
          timeOut: 2000,
        });
        this._router.navigate(['/system/role']).then();
      }
    );
  }

  onUpdateRole() {
    if (!this.modelRole.name) {
      this.toastr.error('Tên vai trò không được để trống!', 'Lỗi', {
        timeOut: 2000,
      });
      return
    }
    this.roleService.updateRole(this.modelRole).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.toastr.success('Cập nhật nhóm quyền thành công!', 'Thành công', {
          timeOut: 2000,
        });
        this._router.navigate(['/system/role']).then();
      }
    );
  }

  onBack() {
    this._router.navigate(['/system/role']).then();
  }

  onGetDetailRole() {
    this.roleService.getDetailRole(this.idRole).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        const arrUsers: any = [];
        this.modelRole = data.data;
        this.modelRole.menuIds.forEach((x: { id: number; }) => {
          this.fnCheckMenu(x.id)
        });
        this.modelRole.permissionIds.forEach((x: { id: number; }) => {
          this.fnCheckPermision(x.id)
        });
        this.listItemUser = data.data.userIds;
        this.listItemUser.forEach(x => {
          arrUsers.push(x.userId)
        });
        if (this.modelRole.districtId) {
          this.onGetDataDistrict(this.modelRole.provinceId);
        };
        if (this.modelRole.wardId) {
          this.onGetDataWard(this.modelRole.provinceId);
        };
        this.modelRole.userIds = arrUsers;
      }
    );
  }

  onGetDataProvice() {
    this._roleService.getDataProvince().subscribe(result => {
      this.lstProvice = result;
    })
  };

  onGetDataDistrict(item: any) {
    this._roleService.getDataDistrict(item.value).subscribe(result => {
      this.lstDistrict = result;
    })
  }

  onGetDataWard(item: any) {
    this._roleService.getDataWards(item.value).subscribe(result => {
      this.lstWard = result;
    })
  }
}
