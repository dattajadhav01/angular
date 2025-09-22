import { Component } from '@angular/core';

@Component({
  selector: 'app-localstorage',
  standalone: true,
  imports: [],
  templateUrl: './localstorage.component.html',
  styleUrl: './localstorage.component.css'
})
export class LocalstorageComponent {
  coursename = "Python";

 setData(){
    localStorage.setItem("course", this.coursename);
}
}