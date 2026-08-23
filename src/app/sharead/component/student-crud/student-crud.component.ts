import { Component, OnInit } from '@angular/core';
import { studentArr } from '../../const/data';
import { IstudentArr } from '../../model/interface';
@Component({
  selector: 'app-student-crud',
  templateUrl: './student-crud.component.html',
  styleUrls: ['./student-crud.component.scss']
})
export class StudentCrudComponent implements OnInit {
studentData:IstudentArr[]=studentArr;
isInEditMode:boolean=false;
editId!:number;
editObj!:IstudentArr
  constructor() { }

  ngOnInit(): void {
  }
  onAdd(fname:HTMLInputElement,lname:HTMLInputElement,email:HTMLInputElement,contact:HTMLInputElement){
   let Fname = fname.value;
   let Lname = lname.value;
   let Email=  email.value;
   let Contact = contact.value;
    let newObj={
      id:Date.now(),
      fname:Fname,
      lname:Lname,
      email:Email,
      contact:Contact
  
}
this.studentData.push(newObj);
  }
  onRemove(id:number){
    let getConform = confirm("Are you sure you want to delete this")
    if(getConform){
      let getIndex= this.studentData.findIndex(e=>e.id===id);
      this.studentData.splice(getIndex,1)
    }
  }
  onUpdate(fname:HTMLInputElement,lname:HTMLInputElement,email:HTMLInputElement,contact:HTMLInputElement){
    const updateId = this.editId;
    let Fname = fname.value;
   let Lname = lname.value;
   let Email=  email.value;
   let Contact = contact.value;
    let updateObj={
      id:Date.now(),
      fname:Fname,
      lname:Lname,
      email:Email,
      contact:Contact
  
}
let index = this.studentData.findIndex(i=>i.id===updateId);
this.studentData[index]=updateObj;
this.isInEditMode = false;

  }
  onEdit(studentData:IstudentArr,fname:HTMLInputElement,lname:HTMLInputElement,email:HTMLInputElement,contact:HTMLInputElement){
    this.isInEditMode = true;
    this.editId=studentData.id;
    this.editObj = studentData;
    fname.value=studentData.fname;
    lname.value=studentData.lname;
    email.value=studentData.email;
    contact.value=studentData.contact

  }

}
