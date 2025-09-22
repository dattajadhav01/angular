import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-parameterrouting',
  standalone: true,
  imports: [],
  templateUrl: './parameterrouting.component.html',
  styleUrl: './parameterrouting.component.css'
})
export class ParameterroutingComponent {

  
  id: any;  

  //object
constructor(private activatedroute : ActivatedRoute){
  debugger;
  this.id = this.activatedroute.snapshot.paramMap.get("id");
  // debugger;
  console.log("this is id fetch by routing",this.id);

}


} 
