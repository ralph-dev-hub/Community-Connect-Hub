import { Component } from '@angular/core';
import { Router } from '@angular/router'

@Component({
  selector: 'app-nav-bar-component',
  imports: [],
  templateUrl: './nav-bar-component.html',
  styleUrl: './nav-bar-component.css',
})
export class NavBarComponent {

    constructor(private router : Router ) {

  }

  HubInBox(){
    this.router.navigate(['home/hub-in-box']);
  }

  Marketplace(){
    this.router.navigate(['home/marketplace']);
  }

  LinkHub(){
    this.router.navigate(['home/link-hub']);
  }

}
