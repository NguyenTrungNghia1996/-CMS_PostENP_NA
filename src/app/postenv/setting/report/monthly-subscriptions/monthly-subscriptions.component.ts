import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import moment from 'moment';
import { DaterangepickerConfig } from 'ng2-daterangepicker';
import { ToastrService } from 'ngx-toastr';
import { ApexChartOptions } from 'src/app/pages/charts/charts.model';
import { HomeService } from 'src/app/postenv/home/home.service';
import { ModelDataReport, PageModel } from 'src/app/postenv/models/report';
import { environment } from 'src/environments/environment';
import { ReportService } from '../report.service';

@Component({
  selector: 'app-monthly-subscriptions',
  templateUrl: './monthly-subscriptions.component.html',
  styleUrls: ['./monthly-subscriptions.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class MonthlySubscriptionsComponent implements OnInit {
  public date: string = '';
  public yearCurrent = new Date();
  public chartsInitialized: boolean = false;
  public pieChart: Partial<ApexChartOptions> = {};
  public multiRadialChart: Partial<ApexChartOptions> = {};
  public listUserRegisterService: any = [];
  public dataTurnoverByPackage: ModelDataReport = new ModelDataReport();
  public isLoadingChart: boolean = false;
  public baseApi = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  public pageModel: PageModel = new PageModel();
  public theMonths = new Array("01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12");
  public year = new Date().getFullYear();
  public listUserUsingPacke: ModelDataReport = new ModelDataReport();

  public options: any = {
    locale: {
      format: 'DD/MM/YYYY',
      applyLabel: 'Chọn',
      cancelLabel: 'Hủy',
      customRangeLabel: 'Tùy chọn',
      daysOfWeek: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      monthNames: [
        'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
        'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
      ],
    },
    opens: 'right',
    noDefaultRangeSelected: false,
    language: 'vn',
    autoApply: false,
    minDate: moment(this.yearCurrent).startOf('year'),
    maxDate: new Date(),
  };

  public chosenDate: any = {
    start: null,
    end: null,
  };

  constructor(
    private daterangepickerOptions: DaterangepickerConfig,
    private _homeService: HomeService,
    private _reportService: ReportService,
    private _toarts: ToastrService
  ) {
    this.daterangepickerOptions.settings = {
      alwaysShowCalendars: true,
      locale: { format: 'DD/MM/YYYY' },
      // minYear: 1901,
      showDropdowns: true,
      // maxYear: parseInt(moment().format('YYYY'),10),
      ranges: {
        'Trong tuần': [moment(this.yearCurrent).startOf('isoWeek'), moment().endOf('isoWeek')],
        'Trong tháng': [moment().startOf('month'), moment().endOf('month')],
        'Quý 1': [moment(`${this.yearCurrent.getFullYear()}-01-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-03-31T00:00:00.000`)],
        'Quý 2': [moment(`${this.yearCurrent.getFullYear()}-04-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-06-30T00:00:00.000`)],
        'Quý 3': [moment(`${this.yearCurrent.getFullYear()}-07-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-09-30T00:00:00.000`)],
        'Quý 4': [moment(`${this.yearCurrent.getFullYear()}-10-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-12-31T00:00:00.000`)],
        '6 tháng đầu năm': [moment(`${this.yearCurrent.getFullYear()}-01-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-06-30T00:00:00.000`)],
        '6 tháng cuối năm': [moment(`${this.yearCurrent.getFullYear()}-07-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-12-31T00:00:00.000`)],
        'Trong năm': [moment(this.yearCurrent).startOf('year'), moment(this.yearCurrent).endOf('year')],
      }
    };
  }

  ngOnInit(): void {
    this.listUserRegisterService.pageNumber = 1;
    this.onGetListStatusPackge();
    this.onGetDataCountUserPackage();
    this.onGetNumberUserUsingPackage();
  }
  onGetAll() {
    this.date = '';
    this.pageModel.fromDate = '';
    this.pageModel.toDate = '';
    this.onGetDataCountUserPackage();
    this.onGetListStatusPackge();
    this.onGetNumberUserUsingPackage();
  }

  public selectedDate(value: any): void {
    this.pageModel.fromDate = moment(value.start).format('DD/MM/YYYY');
    this.pageModel.toDate = moment(value.end).format('DD/MM/YYYY');
    this.date = `${this.pageModel.fromDate} - ${this.pageModel.toDate}`;
    this.onGetDataCountUserPackage();
    this.onGetListStatusPackge();
    this.onGetNumberUserUsingPackage();
  }

  onGetListStatusPackge() {
    this._homeService.getNumberStatusPackage(this.pageModel).subscribe(data => {
      this.listUserRegisterService = data.data;
      const dataName = data.data.map((x: any) => {
        return x.name
      });
      const dataValue = data.data.map((x: any) => {
        return x.number
      });
      this.pieChart = {
        chart: {
          height: 320,
          type: 'pie',
        },
        colors: ['rgb(83, 105, 248)', 'rgb(247, 126, 83)', 'rgb(67, 211, 158)'],
        series: dataValue,
        labels: dataName,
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
      this.isLoadingChart = true;
    })
  }

  omExportFile() {
    this._reportService.exportFileTurnoverByPackage(this.pageModel).subscribe(data => {
      this._toarts.success('Export file thành công!', 'Thành công', {
        timeOut: 2000,
      });
      window.open(this.baseApi + data.path);
    })
  }

  onGetDataCountUserPackage() {
    this._reportService.getCountUserPackage(this.pageModel).subscribe(data => {
      const dataRespone = data.data;
      const totalCount = data.data.total;
      let lstName: any = [];
      let lstCount: any = [];
      if (dataRespone) {
        lstName = dataRespone.map((x: any) => {
          return x.packageName;
        });
      };
      if (lstCount) {
        lstCount = dataRespone.map((x: any) => {
          return x.count;
        });
      };
      this.multiRadialChart = {
        chart: {
          height: 350,
          type: 'radialBar',
        },
        colors: ['#FA7D09', '#FC9D9D', '#708160', '#BE8ABF', '#B206B0', '#F58B54', '#90AACB'],
        plotOptions: {
          radialBar: {
            dataLabels: {
              name: {
                fontSize: '22px',
              },
              value: {
                fontSize: '16px',
              },
              total: {
                show: true,
                label: 'Tổng số',
                formatter: function (w: string): string {
                  return totalCount
                }
              }
            }
          }
        },
        series: lstCount,
        labels: lstName,
      };
      this.chartsInitialized = true;
    })
  };


  onGetNumberUserUsingPackage() {
    this._homeService.getNumberUserUsingPackage(this.listUserUsingPacke, this.pageModel).subscribe(data => {
      this.listUserUsingPacke.data = data.data.result;
      this.listUserUsingPacke.totalItemCount = data.data.totalItemCount;
    });
  };

  onPageChange(numberPage: number) {
    this.listUserUsingPacke.pageNumber = numberPage;
    this.onGetNumberUserUsingPackage();
  };

}
