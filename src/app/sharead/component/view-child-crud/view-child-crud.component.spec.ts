import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewChildCrudComponent } from './view-child-crud.component';

describe('ViewChildCrudComponent', () => {
  let component: ViewChildCrudComponent;
  let fixture: ComponentFixture<ViewChildCrudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewChildCrudComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewChildCrudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
