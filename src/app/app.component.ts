import { Component, HostListener, OnInit } from '@angular/core';
import { getMessaging, onMessage } from "firebase/messaging";
import { AngularFireMessaging } from "@angular/fire/compat/messaging";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
    @HostListener('window:popstate', ['$event']) onPopState(event: any) {
        this._ngbModal.dismissAll();
    };
    title = 'postenp';
    message: any = null;

    constructor(
        private afMessaging: AngularFireMessaging,
        private _ngbModal: NgbModal
    ) {
        if (!localStorage.getItem("lang"))
            localStorage.setItem("lang", "vi");
    }



    listen() {
        const messaging = getMessaging();
        onMessage(messaging, (payload) => {
            this.message = payload;
        });
    }
    ngOnInit(): void {
    }
}
