import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../models/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  @Input() getstudent!: Array<Istd>
  @Output() emitonremoved: EventEmitter<string> = new EventEmitter<string>()
  @Output() emiteditstd: EventEmitter<Istd> = new EventEmitter<Istd>()

  constructor(private _matdailog: MatDialog) { }

  ngOnInit(): void {
  }

  trackbystudent(index: number, student: Istd) {
    return student.stdId
  }

  onRemove(id: string) {

    let config = new MatDialogConfig()
    config.width = '400px'
    config.disableClose = true
    config.data = `Are you sure you want to delete these student `
    let matref = this._matdailog.open(GetConfirmComponent, config)
    matref.afterClosed()
      .subscribe((isconform) => {
        if (isconform) {
          this.emitonremoved.emit(id)
        }
      })
  }

  onEdit(std: Istd) {
    this.emiteditstd.emit(std)
  }

}