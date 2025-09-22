import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-reactiveform',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './reactiveform.component.html',
  styleUrl: './reactiveform.component.css'
})
export class ReactiveformComponent {  

userdata:any;

    ngOnInit() {
      // Initialization logic can go here
      this.userdata = localStorage.getItem('userdata')
      console.log('user data from local storage', this.userdata);
    }



  userform = new FormGroup(
    {
      name: new FormControl('', Validators.required),
      email: new FormControl('',[Validators.required,Validators.email])
    }
  )
  submit(){
    console.log('UserForm Responce',this.userform.value)
  }

}
