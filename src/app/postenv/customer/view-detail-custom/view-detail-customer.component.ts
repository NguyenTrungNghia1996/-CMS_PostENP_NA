import {Component, Input, OnInit, ViewEncapsulation} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import {ActivatedRoute, Router} from '@angular/router';
import {BreadcrumbItem} from 'src/app/shared/page-title/page-title/page-title.model';
import {ModelCustomer} from '../../models/customer.model';
import {CustomerService} from '../customer.service';
import {finalize} from 'rxjs/operators';
import {environment} from 'src/environments/environment';

@Component({
    selector: 'app-view-detail-customer',
    templateUrl: './view-detail-customer.component.html',
    styleUrls: ['./view-detail-customer.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class ViewDetailComponent implements OnInit {
    public modelCustomer: ModelCustomer = new ModelCustomer();
    public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    public pageTitle: BreadcrumbItem[] = [];
    public imageDetail: any = '';
    @Input() idCustomer: number = 0;

    constructor(
        private _router: Router,
        private _customerService: CustomerService,
    ) {
        this.pageTitle = [{label: 'Quản lý bạn đọc', path: '/customer'},
            {label: 'Chi tiết bạn đọc', path: '/', active: true}];
    }

    ngOnInit(): void {
        if (this.idCustomer > 0) {
            this.onGetDetailCustomer(this.idCustomer);
        }

    }

    onErrorHandle($event: any) {
        $event.target.src = '/assets/images/logo/avatar.jpg';
    }

    onBack() {
        this._router.navigate(['/customer'])
    }

    onGetDetailCustomer(id: number) {
        this._customerService.detailCustomer(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.modelCustomer = data.data;
                this.modelCustomer.packageName = this.modelCustomer.packageName.join(', ');
            }
        );
    }

}
