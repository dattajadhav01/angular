import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-getdata',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './getdata.component.html',
  styleUrl: './getdata.component.css'
})
export class GetdataComponent {
  courseDetail: any; //receiver

 constructor(private router : Router){
  
 }


ngOnInit(){
  this.getData(); // method calling
}

  getData(){
    this.courseDetail = localStorage.getItem("course");
    console.log(this.courseDetail);
  }


  goTopnf(){
     this.router.navigate(['getdata/pnf']);
  
  }


  removeData(){
    localStorage.removeItem("course");
    // this.getData(); // method calling
    console.log("Data removed from key 'course'");
  } 

}

