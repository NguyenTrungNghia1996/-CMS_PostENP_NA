import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/core/service/auth.service';
import { FormService } from 'src/app/core/service/form.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loading: boolean = false;
  returnUrl: string = '/dashboard/ecommerce';
  loginForm!: FormGroup;
  formSubmitted: boolean = false;
  error: string = '';
  public passwordInput: boolean = false;
  showPassword: boolean = false;
  public rememberMe: boolean = false;
  public flagValue: string = '';

  public listFlagLanguage = [
    {
      id: 1,
      image: "assets/images/flags/quoc-ky-viet-nam.jpg",
      value: "vi",
      flag: "Vi"
    },
    {
      id: 2,
      image: "assets/images/flags/flag-english.jpg",
      value: "en",
      flag: "En"
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authenticationService: AuthenticationService,
    private fb: FormBuilder,
    private titleService: Title,
    private _formService: FormService
  ) {
    this.loginForm = this.fb.group({
      name: [null, [Validators.required]],
      password: [null, Validators.required,]
    });
    this.flagValue = localStorage.getItem("lang") ?? 'vi';
  }

  ngOnInit(): void {
    const rememberUserStr = localStorage.getItem('rememberUser');
    if (rememberUserStr) {
      const rememberUser = JSON.parse(rememberUserStr);
      this.rememberMe = true;
      this.loginForm.patchValue(rememberUser)
      // this.loginForm.value.name = rememberUser.userName;
      // this.loginForm.value.password = rememberUser.password;
    }
    // reset login status
    this.authenticationService.logout();

    // get return url from route parameters or default to '/'

    // this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard/ecommerce';

  }

  /**
  * convenience getter for easy access to form fields
  */
  get formValues() { return this.loginForm.controls; }

  /**
   * On submit form
   */
  onSubmit(): void {
    this._formService.onTrimDataForm(this.loginForm);
    this.formSubmitted = true;
    if (this.loginForm.valid) {
      this.loading = true;
      localStorage.removeItem('rememberUser');
      if (this.rememberMe) {
        localStorage.setItem('rememberUser', JSON.stringify({
          name: this.loginForm.value.name,
          password: this.loginForm.value.password,
        }));
      } else {
        localStorage.removeItem('rememberUser');
      }
      this.authenticationService.login(this.formValues.name?.value, this.formValues.password?.value)
        .pipe(first())
        .subscribe(
          (data: any) => {
            this.router.navigate(['/']).then();
          },
          (error: any) => {
            this.error = error;
            this.loading = false;
          });
    }

  }

  onChangeRememberMe(e: any) {
    this.rememberMe = e.target.checked;
  }


  onClickTranslate(lang: string) {
    if (lang == this.flagValue) {
      return;
    }
    this.flagValue = lang;
    localStorage.setItem('lang', lang);
    window.location.reload();
  }

}
