import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewEncapsulation,
} from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DomSanitizer } from "@angular/platform-browser";
import { ImageHandler, Options } from "ngx-quill-upload";
import { BreadcrumbItem } from "src/app/shared/page-title/page-title/page-title.model";
import Quill from "quill";
import { environment } from "src/environments/environment";
import { ActivatedRoute, Router } from "@angular/router";
import moment from "moment";
import { ManagerPublisherService } from "../manager-publisher.service";
import { finalize } from "rxjs/operators";
import { PublisherModel } from "src/app/postenv/models/publisher";
import { ToastrService } from "ngx-toastr";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { FormService } from "src/app/core/service/form.service";

Quill.register("modules/imageHandler", ImageHandler);

@Component({
  selector: "app-add-or-edit-publisher",
  templateUrl: "./add-or-edit-publisher.component.html",
  styleUrls: ["./add-or-edit-publisher.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class AddOrEditPublisherComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  public baseUrl = environment.apiUrl.replace("/api", "");
  @Input() isProfile: boolean = false;
  @Input() idPublisher: number = -1;
  @Output() onGetlist = new EventEmitter<string>();
  public isUpdate = false;
  public formData: FormGroup;
  public tabActive: number = 1;
  public modelPublisher: PublisherModel = new PublisherModel();
  private isLoad: boolean = false;
  private dataImage: any;
  public isShowValidate: boolean = false;
  public quillConfig = {
    toolbar: [
      [{ font: [] }, { size: [] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ script: "super" }, { script: "sub" }],
      [{ header: [!1, 1, 2, 3, 4, 5, 6] }, "blockquote", "code-block"],
      [
        { list: "ordered" },
        { list: "bullet" },
        { indent: "-1" },
        { indent: "+1" },
      ],
      ["direction", { align: [] }],
      ["link", "image", "video"],
      ["clean"],
    ],
    imageHandler: {} as Options,
  };

  constructor(
    private _formBuilder: FormBuilder,
    private sanitizer: DomSanitizer,
    private _router: Router,
    private _route: ActivatedRoute,
    private _publisherService: ManagerPublisherService,
    private _toastr: ToastrService,
    private modalService: NgbModal,
    private _formService: FormService
  ) {
    this.pageTitle = [
      { label: "Quản lý nhà xuất bản", path: "/copyright-book/publisher" },
      {
        label: this.isUpdate ? "Cập nhật" : "Thêm mới",
        path: "/",
        active: true,
      },
    ];
    this.formData = this._formBuilder.group({
      name: [
        this.modelPublisher.name,
        [
          Validators.required,
          Validators.maxLength(200)
        ],
      ],
      introduce: [null],
      address: [
        this.modelPublisher.address,
        [
          Validators.required,
          Validators.maxLength(400),
          Validators.minLength(2)
        ],
      ],
      phone: [
        this.modelPublisher.phone,
        [
          Validators.required, Validators.minLength(10), Validators.maxLength(10), Validators.pattern(/(03|05|07|08|09|02)+([0-9]{8})\b/)
        ],
      ],
      email: [
        this.modelPublisher.email,
        [
          Validators.required,
          Validators.maxLength(200),
          Validators.minLength(3),
          Validators.pattern("^[A-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")
        ],
      ],
    });

    this._route.params.subscribe((params) => {
      this.idPublisher = params["id"];
    });
  }

  onAddOrEditPublisher() {
    this._formService.onTrimDataForm(this.formData);
    this.isShowValidate = true;
    if (this.formData.value.image) {
      this.formData.value.image = this.formData.value.image.replace(
        /^.*[\\\/]/,
        ""
      );
    }
    this.modelPublisher.name = this.formData.value.name;
    this.modelPublisher.introduce = this.formData.value.introduce;
    this.modelPublisher.address = this.formData.value.address;
    this.modelPublisher.email = this.formData.value.email;
    this.modelPublisher.phone = this.formData.value.phone;

    if (this.formData.valid) {
      if (!this.isUpdate) {
        this._publisherService
          .addOrEditBookPublisher(this.modelPublisher)
          .pipe(finalize(() => { }))
          .subscribe((data) => {
            if (data.success) {
              this._toastr.success(
                "Thêm mới nhà xuất bản thành công!",
                "Thành công",
                {
                  timeOut: 2000,
                }
              );
              this.modalService.dismissAll("Thành công");
              this._router.navigate(["copyright-book/publisher"]).then();
              this.onGetlist.next();
            }
          });
      } else {
        this.modelPublisher.id = this.idPublisher;
        this._publisherService
          .addOrEditBookPublisher(this.modelPublisher)
          .pipe(finalize(() => { }))
          .subscribe((data) => {
            if (data.success) {
              this._toastr.success(
                "Cập nhật nhà xuất bản thành công!",
                "Thành công",
                {
                  timeOut: 2000,
                }
              );
              this.modalService.dismissAll("Thành công");
              this._router.navigate(["copyright-book/publisher"]).then();
              this.onGetlist.next();
            }
          });
      }
    }
  }

  onGetDetailPublisher(id: number) {
    this._publisherService
      .getDeatilBookPublisher(id)
      .pipe(finalize(() => { }))
      .subscribe((data) => {
        this.formData.patchValue(data.data);
        this.modelPublisher = data.data;
        if (data.data.image) {
          this.modelPublisher.fileData = this.baseUrl + data.data.image;
        }
      });
  }

  onSelect(event: any) {
    this.modelPublisher.fileData = event.addedFiles[0];
    this.isLoad = false;
  }

  onRemove(event: any) {
    this.modelPublisher.fileData = undefined;
    this.modelPublisher.image = "";
  }

  onClick(event: any): void {
    event.stopPropagation();
  }

  getPreviewUrl() {
    if (!this.isLoad) {
      this.isLoad = true;
      if (typeof this.modelPublisher.fileData == "string")
        this.dataImage = this.sanitizer.bypassSecurityTrustStyle(
          `url('${this.modelPublisher.fileData}')`
        );
      else
        this.dataImage = this.sanitizer.bypassSecurityTrustStyle(
          "url(" + URL.createObjectURL(this.modelPublisher.fileData) + ")"
        );
    }
    return this.dataImage;
  }

  get f() {
    return this.formData.controls;
  }

  onBack() {
    this._router.navigate(["copyright-book/publisher"]).then();
  }

  onReset() {
    this.onGetDetailPublisher(this.idPublisher);
  }

  ngOnInit(): void {
    if (this.idPublisher > 0) {
      this.isUpdate = true;
      this.onGetDetailPublisher(this.idPublisher);
    } else {
      this.formData.reset();
      this.modelPublisher = new PublisherModel();
    }
  }
}
