import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { LayoutEventType } from 'src/app/core/constants/events';
import { AuthenticationService } from 'src/app/core/service/auth.service';
import { EventService } from 'src/app/core/service/event.service';
import { environment } from 'src/environments/environment';
import { LEFT_SIDEBAR_TYPE_CONDENSED, LEFT_SIDEBAR_TYPE_DEFAULT } from '../config/layout.model';
import { BrandItem } from '../models/brands.model';
import { CreateNewMenuOption } from '../models/create-new.model';
import { Language } from '../models/language.model';
import { NotificationItem } from '../models/notification.model';
import { ProfileOptionItem } from '../models/profileoption.model';
import { SearchResultItem, SearchUserItem } from '../models/search.model';
import { NotificationService } from "../../../postenv/setting/notification/notification.service";
import { finalize } from "rxjs/operators";
import { PageModel } from "../../../postenv/models/models";
import { AngularFireMessaging } from "@angular/fire/compat/messaging";
import { Router } from '@angular/router';
import { getMessaging, getToken, onMessage } from "firebase/messaging";

@Component({
    selector: 'app-topbar',
    templateUrl: './topbar.component.html',
    styleUrls: ['./topbar.component.scss']
})
export class TopbarComponent implements OnInit {

    @Input() layoutType: string = '';
    @Input() leftSidebarTheme: string = 'light';
    private baseEnvironment = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    public imageString: string = '';
    createMenuOptions: CreateNewMenuOption[] = [];
    notificationList: NotificationItem[] = [];
    languages: Language[] = [];
    brands: BrandItem[] = [];
    profileOptions: ProfileOptionItem[] = [];
    selectedLanguage?: Language;
    searchResults: SearchResultItem[] = [];
    searchUsers: SearchUserItem[] = [];
    public listNotificationPage: PageModel = new PageModel();
    public totalNew = 0;
    public listNew: any = [];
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
    public idFlag: number = 0;
    public flagValue: string = '';


    loggedInUser: any = {};
    topnavCollapsed: boolean = false;

    // output events
    @Output() mobileMenuButtonClicked = new EventEmitter<void>();
    @Output() settingsButtonClicked = new EventEmitter<boolean>();

    constructor(
        private authService: AuthenticationService,
        private eventService: EventService,
        private _notificationService: NotificationService,
        private afMessaging: AngularFireMessaging,
        private router: Router,
    ) {
        this.flagValue = localStorage.getItem("lang") ?? 'vi';
    }

    ngOnInit(): void {

        this._fetchNotifications();

        this.loggedInUser = this.authService.currentUser();
        if (this.loggedInUser.image) {
            this.imageString = this.baseEnvironment + this.loggedInUser.image;
        }

        document.addEventListener('fullscreenchange', this.exitHandler);
        document.addEventListener("webkitfullscreenchange", this.exitHandler);
        document.addEventListener("mozfullscreenchange", this.exitHandler);

        this.getListNotification();
        this.afMessaging.messages.subscribe((message: any) => {
            // Thêm phần tử mới vào mảng lên đầu
            this.listNew.unshift(message.data);
        });

        this.profileOptions = [
            {
                label: 'Thông tin cá nhân',
                icon: 'user',
                redirectTo: '/system/profile',
            },
            {
                label: 'Đăng xuất',
                icon: 'log-out',
                redirectTo: '/auth/login',
            }
        ];

        this.requestPermission();
        // this.listen();
    }

    /**
     * On view init - feather icons
     */
    ngAfterViewInit() {
    }

    /**
     * Fetches notifications
     */
    _fetchNotifications(): void {
        this.notificationList = [{
            text: 'Caleb Flakelar commented on Admin',
            isActive: true,
            subText: '1 min ago',
            icon: 'uil uil-comment-message',
            bgColor: 'primary',
            redirectTo: '/'
        },
        {
            text: 'New user registered.',
            subText: '5 min ago',
            icon: 'uil uil-user-plus',
            bgColor: 'info',
            redirectTo: '/'
        },
        {
            text: 'Cristina Pride',
            subText: 'Hi, How are you? What about our next meeting',
            avatar: 'assets/images/users/avatar-2.jpg',
            bgColor: 'success',
            redirectTo: '/'
        },
        {
            text: 'Caleb Flakelar commented on Admin',
            subText: '2 days ago',
            icon: 'uil uil-comment-message',
            bgColor: 'danger',
            redirectTo: '/'
        },
        {
            text: 'Caleb Flakelar commented on Admin',
            subText: '1 min ago',
            icon: 'uil uil-heart',
            bgColor: 'primary',
            redirectTo: '/'
        },
        {
            text: 'New user registered.',
            subText: '5 min ago',
            icon: 'uil uil-comment-message',
            bgColor: 'info',
            redirectTo: '/'
        },
        {
            text: 'Cristina Pride',
            subText: 'Hi, How are you? What about our next meeting',
            avatar: 'assets/images/users/avatar-3.jpg',
            bgColor: 'success',
            redirectTo: '/'
        },
        {
            text: 'Caleb Flakelar commented on Admin',
            subText: '2 days ago',
            icon: 'uil uil-heart',
            bgColor: 'danger',
            redirectTo: '/'
        }];
    }

    /**
     * changes left sidebar width
     */
    changeSidebarWidth(): void {
        if (document.body.hasAttribute('data-sidebar-size') && document.body.getAttribute('data-sidebar-size') === "condensed") {
            this.eventService.broadcast(LayoutEventType.CHANGE_LEFT_SIDEBAR_TYPE, LEFT_SIDEBAR_TYPE_DEFAULT);
        } else {
            this.eventService.broadcast(LayoutEventType.CHANGE_LEFT_SIDEBAR_TYPE, LEFT_SIDEBAR_TYPE_CONDENSED);
        }


    }

    /**
     * exit handler for full screen mode
     */
    exitHandler(): void {
        let document: any = window.document;

        if (!document.webkitIsFullScreen && !document.mozFullScreen && !document.msFullscreenElement) {
            document.body.classList.remove('fullscreen-enable');
        }
    }

    /**
     * toggles full screen mode
     */
    toggleFullScreen(): void {
        let document: any = window.document;

        document.body.classList.toggle('fullscreen-enable');

        let elem = document.querySelector('.maximize-icon');

        if (elem.hasAttribute('data-toggle') && document.body.getAttribute('data-toggle') === "fullscreen") {
            document.body.removeAttribute('data-toggle');
        } else {
            elem.setAttribute('data-toggle', 'fullscreen')
        }

        if (!document.fullscreenElement && /* alternative standard method */ !document.mozFullScreenElement && !document.webkitFullscreenElement) {  // current working methods
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen();
            } else if (document.documentElement.mozRequestFullScreen) {
                document.documentElement.mozRequestFullScreen();
            } else if (document.documentElement.webkitRequestFullscreen) {
                document.documentElement.webkitRequestFullscreen();
            }
        } else {
            if (document.cancelFullScreen) {
                document.cancelFullScreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.webkitCancelFullScreen) {
                document.webkitCancelFullScreen();
            }
        }
    }


    /**
     * Toggles the right sidebar
     */
    toggleRightSidebar() {
        this.settingsButtonClicked.emit();
    }

    /**
     * Toggle the menu bar when having mobile screen
     */
    toggleMobileMenu(event: any) {
        this.topnavCollapsed = !this.topnavCollapsed;
        event.preventDefault();
        this.mobileMenuButtonClicked.emit();
    }

    handleMissingImage($event: any) {
        $event.target.src = "/assets/images/default-loading-image.png";
    }

    getListNotification() {
        this._notificationService.getListNewNotification(this.listNotificationPage).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                const dataNews = data.data.result;
                this.totalNew = dataNews.filter((x: { isRead: any; }) => !x.isRead).length;
                this.listNew = data.data.result;
            }
        );
    }

    onClickTranslate(lang: string) {
        if (lang == this.flagValue) {
            return;
        }
        this.flagValue = lang;
        localStorage.setItem('lang', lang);
        this.router.navigate(['/home']).then(() => {
            window.location.reload();
        });
    }

    requestPermission() {
        const messaging = getMessaging();
        getToken(messaging, { vapidKey: environment.firebase.vapidKey })
            .then((currentToken) => {
                if (currentToken) {
                    this.saveTokenFirebase(currentToken)
                } else {
                    console.log('No registration token available. Request permission to generate one.');
                }
            })
            .catch((err) => {
            });
    }

    saveTokenFirebase(currentToken: any) {
        this._notificationService.saveTokenFireBase(currentToken).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
            }
        );
    }

    listen() {
        const messaging = getMessaging();
        onMessage(messaging, (payload) => {
            console.log('Message received. ', payload);
            this.listNew.unshift(payload.data);
        });
    }

    onErrorHandle($event: any) {
        $event.target.src = '/assets/images/flags/notification-icon.png';
    }
}
