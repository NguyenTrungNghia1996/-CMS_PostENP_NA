import { NgbDateParserFormatter, NgbDateStruct } from "@ng-bootstrap/ng-bootstrap";
import { Injectable } from "@angular/core";

@Injectable()
export class NgbDateCustomParserFormatter extends NgbDateParserFormatter {
    parse(value: string): NgbDateStruct | null {
        if (value) {
            const dateParts = value.trim().split('/');

            let dateObj: NgbDateStruct = { day: <any>null, month: <any>null, year: <any>null }
            const dateLabels: any = Object.keys(dateObj);

            dateParts.forEach((datePart, idx) => {
                // @ts-ignore
                dateObj[dateLabels[idx]] = parseInt(datePart, 10) || <any>null;
            });
            return dateObj;
        }
        return null;
    }

    format(date: NgbDateStruct | null): string {
        return date ? `${padNumber(date.day)}/${padNumber(date.month)}/${date.year || ''}` : '';
    }
}

function padNumber(value: number | null) {
    if (!isNaN(<number>value) && value !== null) {
        return `0${value}`.slice(-2);
    } else {
        return '';
    }
}
