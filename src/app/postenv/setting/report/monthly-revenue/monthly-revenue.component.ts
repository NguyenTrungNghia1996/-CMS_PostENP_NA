import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import moment from 'moment';
import { DaterangepickerConfig } from 'ng2-daterangepicker';
import { ApexChartOptions } from 'src/app/pages/charts/charts.model';
import * as _ from 'lodash';
import { ReportService } from '../report.service';
import { ModelDataReport } from 'src/app/postenv/models/report';
import { environment } from 'src/environments/environment';
import { ToastrService } from 'ngx-toastr';
import { PageModel } from 'src/app/postenv/models/models';

@Component({
  selector: 'app-monthly-revenue',
  templateUrl: './monthly-revenue.component.html',
  styleUrls: ['./monthly-revenue.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class MonthlyRevenueComponent implements OnInit {
  private apiBase = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  pageTitle: BreadcrumbItem[] = [];
  date: string = '';
  yearCurrent = new Date();
  month: any = null;
  year: any = null;
  lstYear: any = [];
  chartsInitialized: boolean = false;
  isLoadingChart: boolean = false;
  basicColumnChart: Partial<ApexChartOptions> = {};
  basicBarChart: Partial<ApexChartOptions> = {};
  dataBarchartName: Array<any> = [];
  dataBarchartValue: Array<any> = [];
  arrColor: Array<any> = ['#F47C7C', '#FFE3A9', '#6BCB77', '#1363DF', '#37E2D5', '#A760FF', '#92B4EC'];
  dataNameTurnoverByPackage: any = [];
  dataMonenyTurnoverByPackage: any = [];
  theMonths = new Array("01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12");
  yearCurrentTable = new Date().getFullYear();
  lstTH: any = [];
  lstTotal: any = [];
  dataTurnoverByMonth: any = [];
  dataTurnoverByPackage: any = [];
  dataTurnoverMonthByPackage: any = {};
  pageModel: PageModel = new PageModel();
  daterange: any = {};
  options: any = {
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
    maxDate: new Date(),
  };
  chosenDate: any = {
    start: null,
    end: null,
  };

  constructor(
    private daterangepickerOptions: DaterangepickerConfig,
    private _reportService: ReportService,
    private _toarts: ToastrService
  ) {
    this.pageModel.pageSize = 1000;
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
    this.dataBarchartValue = [100, 200, 300, 500, 600];
  }


  ngOnInit(): void {
    this.onGetRevenueByMonth();
    this.onGetRevenueByPackage();
    this.onGetTurnoverMonthByPackage();
  }
  onGetAll() {
    this.daterange.start = null;
    this.daterange.end = null;
    this.date = '';
    this.onGetAllData();
  }

  public selectedDate(value: any): void {
    this.daterange.start = value.start;
    this.daterange.end = value.end;

    this.onGetAllData();
  }

  private onGetAllData() {
    if (this.daterange.start) {
      this.pageModel.fromDate = moment(this.daterange.start).format('DD/MM/YYYY');
      this.pageModel.toDate = moment(this.daterange.end).format('DD/MM/YYYY');
      this.date = `${this.pageModel.fromDate} - ${this.pageModel.toDate}`;
    } else {
      this.pageModel.fromDate = '';
      this.pageModel.toDate = '';
    }
    this.onGetTurnoverMonthByPackage();
    this.onGetRevenueByMonth();
    this.onGetRevenueByPackage();
  }

  onGetRevenueByMonth() {
    this._reportService.getRevenueByMonth(this.pageModel)
      .subscribe(result => {
        this.dataTurnoverByMonth = result;
        let dataName = this.dataTurnoverByMonth.map((x: any) => {
          return x.name;
        });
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
              // endingShape: 'rounded',
              columnWidth: '50%',
            },
          },
          dataLabels: {
            enabled: true,
            formatter: function (value: any) {
              if (value >= 1000000000) {
                return (value / 1000000000).toFixed(1).replace(/\.0$/, '') + ' tỷ'.toString();
              }
              if (value >= 1000000) {
                return (value / 1000000).toFixed(1).replace(/\.0$/, '') + ' tr';
              }
              if (value >= 1000) {
                return (value / 1000).toFixed(1).replace(/\.0$/, '') + ' ng';
              }
              return value.toString();
            }
          },
          stroke: {
            show: true,
            width: 2,
            colors: ['rgb(83, 105, 248)']
          },
          series: [{
            name: 'Doanh thu',
            data: this.dataTurnoverByMonth.map((x: any) => {
              {
                return x.money;
              }
            })
          }],
          xaxis: {
            categories: dataName,
          },
          legend: {
            offsetY: 7,
          },
          yaxis: {
            title: {
              text: 'Triệu VNĐ',
              style: {
                fontSize: '14px',
              },
            },
            labels: {
              formatter: function (val) {
                let money = `${val}`
                return money = (val / 1000000).toFixed(1).replace(/\.0$/, '');
              }
            }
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
                let money = `${val}`
                return money = (val / 1000000).toFixed(1).replace(/\.0$/, '') + ' Triệu VNĐ';
              }
            }
          }
        };
        this.chartsInitialized = true;
        this.isLoadingChart = true;
      })
  }

  onGetRevenueByPackage() {
    this._reportService.getRevenueByPackage(this.pageModel).subscribe(data => {
      this.dataTurnoverByPackage = data;
      this.dataNameTurnoverByPackage = this.dataTurnoverByPackage.map((x: any) => {
        return x.namePackage;
      });
      this.dataMonenyTurnoverByPackage = this.dataTurnoverByPackage.map((x: any) => {
        return x.money;
      });
      this.basicBarChart = {
        chart: {
          height: 380,
          type: 'bar',
          toolbar: {
            show: false
          }
        },
        plotOptions: {
          bar: {
            horizontal: true,
          }
        },
        dataLabels: {
          enabled: true,
          formatter: function (value: any) {
            if (value >= 1000000000) {
              return (value / 1000000000).toFixed(1).replace(/\.0$/, '') + ' tỷ'.toString();
            }
            if (value >= 1000000) {
              return (value / 1000000).toFixed(1).replace(/\.0$/, '') + ' tr';
            }
            if (value >= 1000) {
              return (value / 1000).toFixed(1).replace(/\.0$/, '') + ' ng';
            }
            return value.toString();
          },
        },
        series: [{
          name: 'Doanh thu',
          data: this.dataMonenyTurnoverByPackage
        }],
        colors: ['rgb(247, 126, 83)'],
        xaxis: {
          categories: this.dataNameTurnoverByPackage,
          labels: {
            formatter: function (value) {
              let num = parseInt(value)
              if (num >= 1000000000) {
                return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + ' tỷ';
              }
              if (num >= 1000000) {
                return (num / 1000000).toFixed(1).replace(/\.0$/, '') + ' tr';
              }
              if (num >= 1000) {
                return (num / 1000).toFixed(1).replace(/\.0$/, '') + ' ng';
              }
              return num.toString();
            }
          },
        },
        tooltip: {
          y: {
            formatter: function (val) {
              var money = `${val}`
              return money = (val / 1000000).toFixed(1).replace(/\.0$/, '') + ' Triệu VNĐ';
            }
          }
        },
        yaxis: {
          max: Math.max(...this.dataMonenyTurnoverByPackage) * 1.2,

        },
      };
      this.isLoadingChart = true;
    });
  };

  nFormatter(num: number) {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace(/\.0$/, '');
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, '');
    }
    return num;
  }

  onGetTurnoverMonthByPackage() {
    this._reportService.getDataTurnoverMonthByPackage(this.pageModel)
      .subscribe(result => {
        this.pageModel.result = result.result;
        this.pageModel.totalItemCount = result.totalItemCount;
        this.pageModel.pageSize = result.pageSize;
        this.pageModel.pageNumber = result.pageNumber;
        this.lstTH = this.pageModel.result[0].data.map((x: any) => {
          if (x.month < 10) {
            return `0${x.month}` + '/' + x.year
          } else {
            return x.month + '/' + x.year
          }
        });

        // for(let i = 0; i < this.lstTH.length; i++){
        //   let total = 0;
        //   for(let j = 0; j < this.pageModel.result.length; j++) {
        //     total += parseInt(this.pageModel.result[j].data[i].total);
        //   }

        //   this.lstTotal.push(total);
        // }
      });
  }

  onPageChange(page: number) {
    if (page && this.pageModel.page != page) {
      this.pageModel.page = page;
      this.onGetTurnoverMonthByPackage();
    }
  }

  exportFileTurnoverByMonth() {
    this._reportService.exportFileTurnoverByMonth(this.pageModel).subscribe(data => {
      window.open(this.apiBase + data.path);
      this._toarts.success('Export file thành công!', 'Thành công', {
        timeOut: 2000
      })
    })
  }

}
