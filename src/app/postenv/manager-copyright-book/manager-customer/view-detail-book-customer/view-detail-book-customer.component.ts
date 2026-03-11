import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModelCustomer } from 'src/app/postenv/models/customer.model';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import { ManagerCustomerService } from '../manager-customer.service';

@Component({
  selector: 'app-view-detail-book-customer',
  templateUrl: './view-detail-book-customer.component.html',
  styleUrls: ['./view-detail-book-customer.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ViewDetailBookCustomerComponent implements OnInit {
  public modelCustomer: ModelCustomer = new ModelCustomer();
  public pageTitle: BreadcrumbItem[] = [];
  public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  @Input() idCustomer: number = 0;

  constructor(
    private _bookCustomerService: ManagerCustomerService,
    private _router: Router,
  ) {
    this.pageTitle = [{ label: 'Quản lý khách mua sách', path: '/copyright-book/manager-customer' },
    { label: 'Chi tiết khách mua sách', path: '/', active: true }];
  }

  onGetBookCustomerById(id: number) {
    this._bookCustomerService.getBookCustomerById(id)
    .subscribe(
      data => {
        this.modelCustomer = data.data;
      }
    );
  }

  onErrorHandle($event: any) {
    $event.target.src = '/assets/images/logo/avatar.jpg';
  }

  onBack() {
    this._router.navigate(['/copyright-book/manager-customer'])
  }

  ngOnInit(): void {
    if (this.idCustomer > 0) {
      this.onGetBookCustomerById(this.idCustomer);
    }
  }

}
