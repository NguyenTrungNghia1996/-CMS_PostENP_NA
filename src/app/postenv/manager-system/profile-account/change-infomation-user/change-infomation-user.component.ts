import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProfileAccountService } from '../profile-account.service';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';
import moment from 'moment';
import { FormService } from 'src/app/core/service/form.service';

@Component({
  selector: 'app-change-infomation-user',
  templateUrl: './change-infomation-user.component.html',
  styleUrls: ['./change-infomation-user.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class ChangeInfomationUserComponent implements OnInit {
  @Input() dataUser: any;
  @Output() onDetailUser = new EventEmitter<string>();
  public minDate: any = {
    day: 1,
    month: 1,
    year: 1950,
  };
  public maxDate: any = {year: new Date().getFullYear(), month: new Date().getMonth(), day: new Date().getDate()};
  public ojbDateMax: any;
  public formDataUser: FormGroup;
  private idUser: number = 0;
  public isValidate: boolean = false;

  constructor(
    private _profileAccountService: ProfileAccountService,
    private _toastr: ToastrService,
    private _formBuilder: FormBuilder,
    private _formService: FormService
  ) {
    this.formDataUser = this._formBuilder.group({
      id: [],
      fullName: ['', [Validators.required, Validators.maxLength(200), Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern("^[0-9]*$"), Validators.minLength(10), Validators.maxLength(10)]],
      birthDay: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.maxLength(200), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$"), Validators.minLength(2)]],
      editorialOfficeId: [],
      image: [],
    })
    const currentUser = JSON.parse(localStorage.getItem('currentUser') ?? "[]");
    this.idUser = currentUser.id;
    const dateConvert = moment(new Date().setDate(new Date().getDate() - 1)).format('DD/MM/yyyy')
    const dateSplit = dateConvert.split('/');
    const objectDateMax = {
      day: parseInt(dateSplit[0]),
      month: parseInt(dateSplit[1]),
      year: parseInt(dateSplit[2]),
    }
    this.ojbDateMax = objectDateMax;
  }

  ngOnInit() {
    this.onGetDetailUser();
  }

  onSubmitEditUsers() {
    this._formService.onTrimDataForm(this.formDataUser);
    this.isValidate = true;
    if (this.formDataUser.valid) {
      this.formDataUser.value.id = this.idUser;
      this.formDataUser.value.birthDay = this.getDate;
      this._profileAccountService.changeInfor(this.formDataUser.value).pipe(
        finalize(() => {
        }),
      ).subscribe(
        data => {
          this._toastr.success('Thay đổi thông tin thành công!', 'Thành công', {
            timeOut: 2000
          });
          this.onGetDetailUser();
          this.onDetailUser.next();
          this.isValidate = false;
        }
      );
    }
  }
  get getDate() {
    return `${this.formDataUser.value.birthDay.day}/${this.formDataUser.value.birthDay.month}/${this.formDataUser.value.birthDay.year}`;
  }
  get f() {
    return this.formDataUser.controls;
  }
  onGetDetailUser() {
    this._profileAccountService.getDetailUser().pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        if (data.birthDay) {
          const arrDate = data.birthDay.split('/');
          const objectDate = {
            day: parseInt(arrDate[0]),
            month: parseInt(arrDate[1]),
            year: parseInt(arrDate[2]),
          }
          data.birthDay = objectDate;
        }
        this.formDataUser.patchValue(data);
        // this.dataUserDetail = data;
      }
    );
  }
  onReset() {
    this.onGetDetailUser();
  }

}
