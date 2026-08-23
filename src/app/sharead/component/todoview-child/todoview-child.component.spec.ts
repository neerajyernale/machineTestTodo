import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoviewChildComponent } from './todoview-child.component';

describe('TodoviewChildComponent', () => {
  let component: TodoviewChildComponent;
  let fixture: ComponentFixture<TodoviewChildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoviewChildComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoviewChildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
