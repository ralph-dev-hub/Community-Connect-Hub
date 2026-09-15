
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeNavBarComponent } from "../home-nav-bar-component/home-nav-bar-component";

export interface PackageFeature {
  icon: string;
  title: string;
  description: string;
}

export interface  TurnkeyPackage {
  id: string;
  badge: string;
  badgeType: 'micro' | 'education' | 'enterprise';
  title: string;
  tagline: string;
  price: string;
  priceSubtext: string;
  featured: boolean;
  features: PackageFeature[];
  whatsAppMsg: string;
}

@Component({
 selector: 'app-turnkey-hub-component',
  imports: [CommonModule, HomeNavBarComponent],
  templateUrl: './turnkey-hub-component.html',
  styleUrl: './turnkey-hub-component.css',
})
export class TurnkeyHubComponent {

  packages: TurnkeyPackage[] = [
    {
      id: 'hub-in-a-box',
      badge: 'Micro-Business',
      badgeType: 'micro',
      title: 'Informal Sector Hub-in-a-Box',
      tagline: 'Complete commercial operational kit for market syndicates, informal traders & retail bays.',
      price: '$450',
      priceSubtext: 'Hardware kit + field onboarding',
      featured: true,
      whatsAppMsg: 'Hi! I am interested in ordering the Informal Sector Hub-in-a-Box turnkey kit.',
      features: [
        {
          icon: 'bi-wifi',
          title: 'Starlink Broadband',
          description: 'High-speed satellite connectivity with ruggedized weather-proof enclosure.'
        },
        {
          icon: 'bi-tablet',
          title: 'Smart POS Terminal',
          description: '10" Industrial Android Tablet pre-installed with Isilo POS management app.'
        },
        {
          icon: 'bi-phone-vibration',
          title: 'Mobile Payments',
          description: 'Built-in EcoCash, InnBucks, and local card payment gateway integration.'
        },
        {
          icon: 'bi-person-badge',
          title: 'Field Support Network',
          description: '2-week on-site setup, training, and maintenance by our Youth Techno-Agents.'
        }
      ]
    },
    {
      id: 'school-portal-bundle',
      badge: 'Education',
      badgeType: 'education',
      title: 'School Portal & Smart ID Bundle',
      tagline: 'End-to-end administration, security, and connectivity solution for educational institutions.',
      price: '$890',
      priceSubtext: 'Complete institutional package',
      featured: false,
      whatsAppMsg: 'Hi! I am reaching out to inquire about the School Portal & Smart ID Bundle.',
      features: [
        {
          icon: 'bi-shield-lock',
          title: 'Campus Broadband',
          description: 'Content-filtered Starlink Kit with high-capacity security router.'
        },
        {
          icon: 'bi-card-heading',
          title: 'Smart ID Badge System',
          description: 'Thermal PVC ID Card Printer, capture camera, and badge design software.'
        },
        {
          icon: 'bi-journal-check',
          title: 'School Portal & WhatsApp Bot',
          description: 'Automated student attendance tracking, fee receipts, and parent updates.'
        },
        {
          icon: 'bi-mortarboard',
          title: 'Onboarding & Migration',
          description: 'On-site database migration, administrative setup, and full staff training.'
        }
      ]
    }
  ];

  getWhatsAppUrl(message: string): string {
    return 'https://wa.me/263779095453?text=' + encodeURIComponent(message);
  }
}