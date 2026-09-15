import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-nav-bar-component',
  imports: [],
  templateUrl: './home-nav-bar-component.html',
  styleUrl: './home-nav-bar-component.css',
})
export class HomeNavBarComponent {

    constructor(private router : Router ) {

  }

  HubInBox(){
    this.router.navigate(['home/hub-in-a-box-link-hub']);
  }

  Marketplace(){
    this.router.navigate(['home/marketplace-link-hub']);
  }

  LinkHub(){
    this.router.navigate(['home/trade-civic-link-hub']);
  }

}
