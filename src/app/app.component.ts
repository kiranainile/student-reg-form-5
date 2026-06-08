import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
studentObj={
  fullName:"kiran ainile",
  email: "kiran@gmail.com",
  mobileNumber: "9637432085",
  gender: "Female",
  course: "bca",
  address: "Udgir, Maharashtra",
  termsAccepted: true
}


  title = 'student-form3';
  @ViewChild('StudentForm')StudentForm!:NgForm

  onsubmit(){
  if(this.StudentForm.invalid){
    return this.StudentForm.control.markAllAsTouched()
  }
  console.log(this.StudentForm.value);
  this.StudentForm.reset()
}

}
