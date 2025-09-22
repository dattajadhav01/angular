import { Component } from '@angular/core';
import { HomeComponent } from '../home/home.component';
import { ProductsComponent } from '../products/products.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HomeComponent, CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  showtextvalue: boolean = false;

  showtext() {
    this.showtextvalue = true;
  }

  hidetext() {
    this.showtextvalue = false;
  }

  toggletext() {
    this.showtextvalue = !this.showtextvalue;
  }

  infotech = 'JVIT';
  fruits = [
    {
      name: 'apple',
      color: 'red',
    },
    {
      name: 'banana',
      color: 'yellow',
    },
    {
      name: 'grapes',
      color: 'purple',
    },
    {
      name: 'orange',
      color: 'orange',
    },
    {
      name: 'kiwi',
      color: 'brown',
    },
  ];

  blogs = [
    {
      title: 'Angular',
      author: 'Ganes',
      content:
        'Angular is a platform and framework for building single-page client applications using HTML and TypeScript. Angular is written in TypeScript. It implements core and optional functionality as a set of TypeScript libraries that you import into your applications.',
    },
    {
      title: 'React',
      author: 'Suresh',
      content:
        'React is a free and open-source front-end JavaScript library for building user interfaces based on UI components. It is maintained by Meta (formerly Facebook) and a community of individual developers and companies.',
    },
    {
      title: 'Vue',
      author: 'Ramesh',
      content:
        'Vue.js is an open-source model–view–viewmodel front end JavaScript framework for building user interfaces and single-page applications. It was created by Evan You, and is maintained by him and the rest of the active core team members.',
    },
  ];
}
