import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-templatedriven',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './templatedriven.component.html',
  styleUrl: './templatedriven.component.css'
})
export class TemplatedrivenComponent {

user = { 
  name: '', email: ''
}


submit(){
  console.log(this.user);
localStorage.setItem('userdata',this.user.name + ' ' + this.user.email);

}
}
