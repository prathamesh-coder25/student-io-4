import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istd } from '../../models/student';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
@Input()getstudentedit!:Istd
@ViewChild('studentform') studentform!:NgForm
@Output()emitaddstudent :EventEmitter<Istd>=new EventEmitter<Istd>()
@Output()emitupdate :EventEmitter<Istd>=new EventEmitter<Istd>()

isineditmode :boolean=false
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getstudentedit'].currentValue){
      this.studentform.form.patchValue(this.getstudentedit)
      this.isineditmode=true
    }
  }

onSubmit(){
if(this.studentform.valid){
   let new_student:Istd={
    ...this.studentform.value,
    stdId:Date.now().toString()
   }
   this.studentform.reset()
   this.emitaddstudent.emit(new_student)
}
  }

onUpdate(){
if(this.studentform.valid){
      let new_stdupdated:Istd={
      ...this.studentform.value,
      stdId:this.getstudentedit.stdId
    }
    this.emitupdate.emit(new_stdupdated)
    this.studentform.reset()
    this.isineditmode=false

}
  }

}
