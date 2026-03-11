import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import _ from 'lodash';
import moment from 'moment';
import { DaterangepickerConfig } from 'ng2-daterangepicker';
import { ToastrService } from 'ngx-toastr';
import { ApexChartOptions } from 'src/app/pages/charts/charts.model';
import { environment } from 'src/environments/environment';
import { ManagerCopyrightBookService } from '../manager-copyright-book.service';

@Component({
  selector: 'app-manager-book-revenue',
  templateUrl: './manager-book-revenue.component.html',
  styleUrls: ['./manager-book-revenue.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class ManagerBookRevenueComponent implements OnInit {
  date: string = '';
  yearCurrent = new Date();
  lstTH: any = [];
  isLoadingChartTurnoverByMonth: boolean = false;
  isLoadingChartTotalTurnoverByPublisher: boolean = false;
  isLoadingDataTurnoverByMonthOfPublisher: boolean = false;
  basicColumnChart: Partial<ApexChartOptions> = {};
  basicBarChart: Partial<ApexChartOptions> = {};
  apiUrl = environment.apiUrl.replace('/api', '');
  daterange: any = {};
  dataTurnoverByMonthOfPublisher: any = {
    result: [],
    totalItemCount: 0,
    pageNumber: 1,
    pageSize: 10
  }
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
    minDate: moment(this.yearCurrent).startOf('year'),
  };

  chosenDate: any = {
    start: null,
    end: null,
  };

  constructor(
    private daterangepickerOptions: DaterangepickerConfig,
    private _apiService: ManagerCopyrightBookService,
    private _toastr: ToastrService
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

  onGetAll() {
    this.daterange.start = null;
    this.daterange.end = null;
    this.date = '';
    this.onSearchDataByDate();
  }

  onSelectedDate(value: any): void {
    this.daterange.start = value.start;
    this.daterange.end = value.end;
    this.date = `${moment(value.start).format('DD/MM/YYYY')} - ${moment(value.end).format('DD/MM/YYYY')}`;
    this.onSearchDataByDate();
  }

  onSearchDataByDate() {
    if (this.daterange.start) {
      this.daterange.fromDate = moment(this.daterange.start).format('DD/MM/YYYY');
      this.daterange.toDate = moment(this.daterange.end).format('DD/MM/YYYY');
    } else {
      this.daterange.fromDate = '',
        this.daterange.toDate = '';
    }
    this.onGetDataTurnoverByMonth();
    this.onGetDataTotalTurnoverByPublisher();
    this.onGetTurnoverByMonthOfPublisher();
  }

  onGetDataTurnoverByMonth() {
    this._apiService.getTurnoverByMonth(this.daterange).subscribe(success => {
      let data = success;
      let dataName = data.map((x: any) => {
        return x.name;
      });
      let dataValue = data.map((x: any) => {
        return x.money;
      })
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
          data: dataValue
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
            formatter: function (val: any) {
              let money = `${val}`
              return money = (val / 1000000).toFixed(1).replace(/\.0$/, '') + ' Triệu VNĐ';
            }
          }
        }
      };
      this.isLoadingChartTurnoverByMonth = true;
    });
  };

  onGetDataTotalTurnoverByPublisher() {
    this._apiService.getTotalTurnoverInMonthByPublisher(this.daterange).subscribe(success => {
      let data = success;
      let dataName = data.map((x: any) => {
        return x.publisherName;
      });
      let dataValue = data.map((x: any) => {
        return x.money;
      })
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
          data: dataValue
        }],
        colors: ['rgb(247, 126, 83)'],
        xaxis: {
          categories: dataName,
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
              let money = `${val}`
              return money = (val / 1000000).toFixed(1).replace(/\.0$/, '') + ' Triệu VNĐ';
            }
          }
        },
        yaxis: {
          max: Math.max(...dataValue) * 1.2,
        },
      };
      this.isLoadingChartTotalTurnoverByPublisher = true;
    });
  };

  onGetTurnoverByMonthOfPublisher() {
    this._apiService.getDataTurnoverByMonthOfPublisher(this.daterange, this.dataTurnoverByMonthOfPublisher).subscribe(data => {
      this.lstTH = data.result[0].data.map((x: any) => {
        if (x.month < 10) {
          return `0${x.month}` + '/' + x.year
        } else {
          return x.month + '/' + x.year
        }
      });
      this.dataTurnoverByMonthOfPublisher = data;
      this.isLoadingDataTurnoverByMonthOfPublisher = true;
    })

  }

  onPageChange(numberPage: any) {
    this.dataTurnoverByMonthOfPublisher.pageNumber = numberPage;
    this.onGetTurnoverByMonthOfPublisher();
  }

  onExportFile() {
    this._apiService.exportFileTurnover(this.daterange).subscribe(data => {
      this._toastr.success('Export file thành công!', 'Thành công', {
        timeOut: 2000
      })
      window.open(this.apiUrl + data.path);
    })
  }

  ngOnInit(): void {
    this.onSearchDataByDate();
  };

}
