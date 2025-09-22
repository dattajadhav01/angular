import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReversePipe } from "../reverse.pipe";

@Component({
  selector: 'app-pipes',
  standalone: true,
  imports: [CommonModule, ReversePipe],
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.css'
})
export class PipesComponent {

courseName = "Angular Framework";
interest = 0.18;
salary = 45000;

employee = [  
  { name:'John',age:25, salary:55000
  },
  { name:'Smith',age:35, salary:75000
  },  
  { name:'Mark',age:40, salary:65000
  } 
]

}
