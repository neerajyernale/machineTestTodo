import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { IstudentArr } from '../../model/interface';
import { studentArr } from '../../const/data';

@Component({
  selector: 'app-view-child-crud',
  templateUrl:'./view-child-crud.component.html',
  styleUrls: ['./view-child-crud.component.scss']
})
export class ViewChildCrudComponent implements OnInit {
stdData:IstudentArr[]=studentArr;
@ViewChild('fname')fname!:ElementRef
@ViewChild('lname')lname!:ElementRef
@ViewChild('contact')contact!:ElementRef
@ViewChild('email')email!:ElementRef

editId!:number
isInEditMode:boolean=false;

  constructor() { }

  ngOnInit(): void {
  }

  onAdd(){
  const newObj =
  {
    id:Date.now(),
    fname:this.fname.nativeElement.value,
    lname:this.lname.nativeElement.value,
    email:this.email.nativeElement.value,
    contact:this.contact.nativeElement.value
  }
  this.stdData.push(newObj);
  }
  onUpdate(){
   let updateId = this.editId;
   let updateObj={
    id:updateId,
    fname:this.fname.nativeElement.value,
    lname:this.lname.nativeElement.value,
    email:this.email.nativeElement.value,
    contact:this.contact.nativeElement.value
   }
   this.isInEditMode=false;
   let getIndex= this.stdData.findIndex(t=>t.id===updateId);
   this.stdData[getIndex]=updateObj;
  }
onEdit(data:IstudentArr){
  this.editId=data.id;
  this.isInEditMode=true;
  this.fname.nativeElement.value = data.fname;
  this.lname.nativeElement.value = data.lname;
  this.email.nativeElement.value = data.email;
  this.contact.nativeElement.value = data.contact;
}
onRemove(id:number){
  let getConfirm  = confirm('Are you sure you want ot delete it')
  if(getConfirm){
    let getIndex = this.stdData.findIndex(t=>t.id===id);
    this.stdData.splice(getIndex,1)
  }
}
}
