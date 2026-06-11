import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/student';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  editstdobj!: Istd
  StudentArr: Array<Istd> = [
{
  fname: 'Raj',
  lname: 'Mane',
  email: 'raj.mane@gmail.com',
  Iscomplete: true,
  stdId: '601'
},
{
  fname: 'Kunal',
  lname: 'Bhosale',
  email: 'kunal.bhosale@gmail.com',
  Iscomplete: false,
  stdId: '602'
},
{
  fname: 'Abhishek',
  lname: 'Wagh',
  email: 'abhishek.wagh@gmail.com',
  Iscomplete: true,
  stdId: '603'
},
{
  fname: 'Swapnil',
  lname: 'Gavli',
  email: 'swapnil.gavli@gmail.com',
  Iscomplete: false,
  stdId: '604'
},
{
  fname: 'Nitin',
  lname: 'Lokhande',
  email: 'nitin.lokhande@gmail.com',
  Iscomplete: true,
  stdId: '605'
},
{
  fname: 'Ganesh',
  lname: 'Kadam',
  email: 'ganesh.kadam@gmail.com',
  Iscomplete: false,
  stdId: '606'
},
{
  fname: 'Mahesh',
  lname: 'Shelke',
  email: 'mahesh.shelke@gmail.com',
  Iscomplete: true,
  stdId: '607'
},
{
  fname: 'Sachin',
  lname: 'Shinde',
  email: 'sachin.shinde@gmail.com',
  Iscomplete: false,
  stdId: '608'
},
{
  fname: 'Ajay',
  lname: 'Raut',
  email: 'ajay.raut@gmail.com',
  Iscomplete: true,
  stdId: '609'
},
{
  fname: 'Vikas',
  lname: 'Bhagat',
  email: 'vikas.bhagat@gmail.com',
  Iscomplete: false,
  stdId: '610'
}
  ]
  constructor(private _snackbar: SnackbarService) { }

  ngOnInit(): void {
  }

  addstudent(addstd: Istd) {
    this.StudentArr.push(addstd)
    this._snackbar.Opensnakbar(`Student  Added the successfully ${addstd.fname} `)
  }

  onremoved(id: string) {
    let getindex = this.StudentArr.findIndex(s => (s.stdId === id))
    let removedarr = this.StudentArr.splice(getindex, 1)
    this._snackbar.Opensnakbar(`Student Removed Successfully ${removedarr[0].stdId} `)

  }

  oneditstd(editstd: Istd) {
    this.editstdobj = editstd
  }

  onupdatebtn(updatedobj: Istd) {
    let getindex = this.StudentArr.findIndex(s => (s.stdId === updatedobj.stdId))
    this.StudentArr[getindex] = updatedobj
    this._snackbar.Opensnakbar(`Student Updated Successfully ${updatedobj.fname} `)

  }

}
