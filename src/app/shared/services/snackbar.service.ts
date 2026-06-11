import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

 constructor(
    private _snakbar: MatSnackBar
  ) { }

  Opensnakbar(msg: string) {
    this._snakbar.open(msg, 'close', {
      verticalPosition: 'top',
      horizontalPosition: 'left',
      duration: 3000
    })
  }
}