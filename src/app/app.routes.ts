import { Routes } from '@angular/router';
import { AboutUsComponent } from './about-us-component/about-us-component';
import { HomeComponent } from './home-component/home-component';
import { AppointmentComponent } from './appointment-component/appointment-component';

// Child components for service categories
import { LinkHubComponent } from './home/link-hub-component/link-hub-component';
import { MarketPlaceComponent } from './home/market-place-component/market-place-component';
import { WelcomeComponent } from './home/welcome-component/welcome-component';
import { TurnkeyHubComponent } from './home/turnkey-hub-component/turnkey-hub-component';

// Schools Module
import { SchoolsWelcomeComponent } from './schools-components/com.guests.module/welcome-component/welcome-component';

export const routes: Routes = [
  // 1. Root redirect to /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // 2. Parent Route with Child Outlets
  {
    path: 'home',
    component: HomeComponent,
    children: [
      // Default child redirect MUST come first inside children
      { path: '', redirectTo: 'welcome', pathMatch: 'full' },
      
      { path: 'welcome', component: WelcomeComponent },
      { path: 'marketplace-link-hub', component: MarketPlaceComponent },
      { path: 'trade-civic-link-hub', component: LinkHubComponent },
      { path: 'hub-in-a-box-link-hub', component: TurnkeyHubComponent },
    ]
  },

  // 3. Top-level standalone routes
  { path: 'contact-us', component: AppointmentComponent },
  { path: 'registered-schools', component: SchoolsWelcomeComponent },
  { path: 'about-us', component: AboutUsComponent },

  // 4. Wildcard catch-all route MUST be last
  { path: '**', redirectTo: 'home' }
];