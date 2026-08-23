import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoItemsComponent } from './sharead/component/todo-items/todo-items.component';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from "@angular/material/icon";
import { StudentCrudComponent } from './sharead/component/student-crud/student-crud.component';
import { ViewChildCrudComponent } from './sharead/component/view-child-crud/view-child-crud.component';
import { FormsModule } from '@angular/forms';
import { TodoviewChildComponent } from './sharead/component/todoview-child/todoview-child.component';

@NgModule({
  declarations: [
    AppComponent,
    TodoItemsComponent,
    StudentCrudComponent,
    ViewChildCrudComponent,
    TodoviewChildComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
