import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'firstApp';

  color: string = 'blue';
  fontSize: number = 20;

getStyles(){
  return{
    backgroundColor: this.color,
     fontSize: this.fontSize +'px',
      
};

}

isSpecial: boolean = true;  
isModified : boolean = false;

getClasses(){
  return{
    'special-text': this.isSpecial,
    'modified-border': this.isModified
  };

}
} 
