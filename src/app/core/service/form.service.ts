import { Injectable } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';

@Injectable({
    providedIn: 'root'
})
export class FormService {

    constructor() { }

    onTrimDataForm(formData: FormGroup) {
        let formGroup: any = formData;
        Object.keys(formGroup.controls).forEach((key) => {
            if (formData.controls[key] instanceof FormArray) {
                let forms = formData.controls[key] as FormArray;
                for (let control of forms.controls) {
                    if (control instanceof FormGroup) {
                        this.onTrimDataForm(control);
                    }
                }
            } else if (formData.controls[key] instanceof FormGroup) {
                let formg = formData.controls[key] as FormGroup;
                this.onTrimDataForm(formg);
            } else if (formGroup.get(key).value != null && typeof formGroup.get(key).value == 'string')
                formGroup.get(key).setValue(formGroup.get(key).value.trim());
        });
    }
}
