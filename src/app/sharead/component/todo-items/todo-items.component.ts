import { Component, OnInit } from '@angular/core';
import { todoArr } from '../../const/data';
import { ItodoArr } from '../../model/interface';
@Component({
  selector: 'app-todo-items',
  templateUrl: './todo-items.component.html',
  styleUrls: ['./todo-items.component.scss']
})
export class TodoItemsComponent implements OnInit {
  isInEditMode:boolean=false;
  editTodo!: ItodoArr;
  editId!:number;
todoObj : ItodoArr[] = todoArr;
  constructor() { }

  ngOnInit(): void {
  }
  onClick(todo:HTMLInputElement,sel:HTMLSelectElement){
    let val = todo.value;
    let select = sel.value;
     let newTodo={
       id:Date.now(),
       task: val,
       status:select
     }
     this.todoObj.push(newTodo);


  }
  onEdit(data: ItodoArr , todo:HTMLInputElement,sel:HTMLSelectElement){
    this.isInEditMode = true;
    this.editId = data.id;
    todo.value = data.task;
    sel.value = data.status;
  }
  onRemove(id:number){
    let getConform = confirm('are you sure you want to tdelete this')
    if(getConform){
      let getIndex = this.todoObj.findIndex(e=>e.id===id);
      this.todoObj.splice(getIndex,1)
    } 

  }
onUpdate(todo:HTMLInputElement,sel:HTMLSelectElement){
  const updateId = this.editId;
  const val = todo.value;
  const select = sel.value;
  const updateObj = {
    id: updateId,
    task: val,
    status: select
  };

  const index = this.todoObj.findIndex(item => item.id === updateId);
  this.todoObj[index]=updateObj;
    this.isInEditMode = false;
  }
}


;
