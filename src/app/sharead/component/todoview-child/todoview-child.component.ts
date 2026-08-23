import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ItodoArr } from '../../model/interface';
import { todoArr } from '../../const/data';

@Component({
  selector: 'app-todoview-child',
  templateUrl: './todoview-child.component.html',
  styleUrls: ['./todoview-child.component.scss']
})
export class TodoviewChildComponent implements OnInit {
  todoData:ItodoArr[]=todoArr;
isInEditMode:boolean=false;
editId!:number
editObj!:ItodoArr
@ViewChild('todo')todo!:ElementRef;
@ViewChild('sel')sel!:ElementRef;
  constructor() { }

  ngOnInit(): void {
  }

  onAdd(){
    let newObj ={
      id:Date.now(),
      task:this.todo.nativeElement.value,
      status:this.sel.nativeElement.value 
    }
    this.todoData.push(newObj);
  }
  onRemove(id:number){
    let getConformation = confirm('Are you sure you want ot delete this');
    if(getConformation){
      let getIndex = this.todoData.findIndex(t=>t.id===id);
      this.todoData.splice(getIndex,1)
    }
  }

  onEdit(data:ItodoArr){
    this.editId= data.id;
    this.todo.nativeElement.value=data.task;
    this.sel.nativeElement.value = data.status
    this.isInEditMode= true;
  }
  
  onUpdate(){
    let updateId = this.editId;
    let updateObj ={
      id:updateId,
      task:this.todo.nativeElement.value,
      status:this.sel.nativeElement.value 
    }
    this.isInEditMode=false
    let getIndex = this.todoData.findIndex(s=>s.id ===updateId);
    this.todoData[getIndex]=updateObj
  }

}
