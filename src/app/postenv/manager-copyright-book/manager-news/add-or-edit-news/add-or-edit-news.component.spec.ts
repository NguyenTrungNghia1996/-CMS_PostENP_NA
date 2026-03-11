import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrEditNewsComponent } from './add-or-edit-news.component';

describe('AddOrEditNewsComponent', () => {
  let component: AddOrEditNewsComponent;
  let fixture: ComponentFixture<AddOrEditNewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddOrEditNewsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddOrEditNewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
