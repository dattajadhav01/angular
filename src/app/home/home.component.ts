import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent {

  // properties declaration or variable declaration
  fruits : any;
  name = 'Angular Application';
  surname = 'Angular Router Example';
  logginbutton: any = 'login';
  logoutbutton: any = 'Logout';

  constructor(private router: Router) {

    
  }
  userProfile() {
    console.log(this.name);
    console.log(this.surname);

  }
  home() {
    console.log(this.logginbutton);
    
  }
  contact() {
    console.log(this.logoutbutton);


  }
  alert(){
    alert("welcome to angular aplication");
  }






  blogs=[
    {title:"angular course",
      description : "front end framework"

    },
    {
      title : "python course",
    description : "back end framework"
  },
  {
    title : " java course",
    description : "programming language"

  }

  ]
  allBlogs()
  {
    console.log(this.blogs);
  }

      cars = [
        {
          brand: "BMW",
          model: "X5",
          year: 2020    
        },
        {
          brand: "Audi",  
          model: "Q7",
          year: 2021  
        }
        ,{
          brand: "Mercedes",
          model: "GLE",
          year: 2022  
        }
 

      ]
  
allCars()
{
  console.log(this.cars);
  
}

















}
