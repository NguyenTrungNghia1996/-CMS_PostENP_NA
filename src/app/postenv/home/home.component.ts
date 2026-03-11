import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { ApexChartOptions } from 'src/app/pages/charts/charts.model';
import { HomeService } from './home.service';
import * as lodash from 'lodash';
import { PageModel } from '../models/editor-office.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class HomeComponent implements OnInit {
  public pieChart: Partial<ApexChartOptions> = {};
  public chartsInitialized: boolean = false;
  public chartsInitializedColum: boolean = false;
  public basicColumnChart: Partial<ApexChartOptions> = {};
  public isVi: boolean = false;
  public listStatisticsSystem: any;
  public listUserRegisterService: any;
  private pieChartName: any;
  private pieChartValue: any;
  private columChartName: any = [];
  private columChartValue: any = [];
  public listUserUsingPacke: PageModel = new PageModel();
  public year = new Date().getFullYear();
  public theMonths = new Array("01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12");
  private pageModel = {
    fromDate: '',
    toDate: '',
  }

  constructor(
    private _router: Router,
    private _homeService: HomeService
  ) {
    this._router.navigate(['/home']).then();
    this.listUserUsingPacke.pageNumber = 1;
  }

  ngOnInit(): void {
    this.onGetStatisticsSystem();
    this.onGetListStatusPackge();
    this.onGetNumberUserUsingPackage();
    this.onGetListUserRegister();
  }

  onGetStatisticsSystem() {
    this._homeService.getStatisticsSystem().subscribe(data => {
      this.listStatisticsSystem = data.data;
    })
  }

  onGetListStatusPackge() {
    this._homeService.getNumberStatusPackage(this.pageModel).subscribe(data => {
      this.listUserRegisterService = data.data;
      this.pieChartName = data.data.map((x: any) => {
        return x.name
      });
      this.pieChartValue = data.data.map((x: any) => {
        return x.number
      });
      this.onSetChart(1);
    })
  }

  onGetListUserRegister() {
    this._homeService.getNumberUserRegisterService().subscribe(data => {
      this.columChartName = data.data.map((x: any) => {
        return x.nameMonth;
      });
      this.columChartValue = data.data.map((x: any) => {
        return x.numberUser;
      });
      this.onSetChart(2);
    })
  }

  onSetChart(typeChart: number) {
    if (typeChart == 1) {
      this.pieChart = {
        chart: {
          height: 320,
          type: 'pie',
        },
        series: this.pieChartValue,
        labels: this.pieChartName,
        colors: ['#66DE93', '#FED049', '#E83A14'],
        legend: {
          show: true,
          position: 'bottom',
          horizontalAlign: 'center',
          // verticalAlign: 'middle',
          floating: false,
          fontSize: '14px',
          offsetX: 0,
          offsetY: 7
        },
        responsive: [{
          breakpoint: 600,
          options: {
            chart: {
              height: 240
            },
            legend: {
              show: false
            },
          }
        }]

      };
      this.chartsInitialized = true;
    }
    if (typeChart == 2) {
      this.basicColumnChart = {
        chart: {
          height: 380,
          type: 'bar',
          toolbar: {
            show: false
          }
        },
        colors: ['rgb(83, 105, 248)'],
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: '50%',
          },
        },
        dataLabels: {
          enabled: true,
          formatter: function (value) {
            return value + ' user'
          }
        },
        stroke: {
          show: true,
          width: 2,
          colors: ['rgb(83, 105, 248)']
        },
        series: [{
          name: '',
          data: this.columChartValue,
        }],
        xaxis: {
          categories: this.columChartName,
        },
        legend: {
          offsetY: 7,
        },
        yaxis: {
          title: {
            style: {
              fontSize: '14px',
            },
          },
          max: Math.max(...this.columChartValue) * 1.5
        },
        grid: {
          row: {
            colors: ['transparent', 'transparent'], // takes an array which will be repeated on columns
            opacity: 0.2
          },
          borderColor: '#f1f3fa'
        },
        tooltip: {
          y: {
            formatter: function (val) {
              return val + ' người đăng ký'
            }
          }
        }
      };
      this.chartsInitializedColum = true;
    }
  }

  onGetNumberUserUsingPackage() {
    this._homeService.getNumberUserUsingPackage(this.listUserUsingPacke, this.pageModel).subscribe(data => {
      this.listUserUsingPacke.result = data.data.result;
      this.listUserUsingPacke.totalItemCount = data.data.totalItemCount;
    })
  }

  onPageChange(numberPage: number) {
    this.listUserUsingPacke.pageNumber = numberPage;
    this.onGetNumberUserUsingPackage();
  }

}
