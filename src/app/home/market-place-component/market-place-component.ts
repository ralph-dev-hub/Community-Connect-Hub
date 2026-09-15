import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeNavBarComponent } from "../home-nav-bar-component/home-nav-bar-component";

interface MarketplaceItem {
  id: string;
  title: string;
  category: 'products' | 'assets' | 'exchange';
  categoryLabel: string;
  description: string;
  price: string;
  location: string;
  postedDate: string;
}

@Component({
  selector: 'app-market-place-component',
  imports: [CommonModule, FormsModule, HomeNavBarComponent],
  templateUrl: './market-place-component.html',
  styleUrl: './market-place-component.css',
})
export class MarketPlaceComponent {

  searchQuery: string = '';
  selectedCategory: string = 'all';

  listings: MarketplaceItem[] = [
    {
      id: '1',
      title: 'Academic & Market Research Support',
      category: 'products',
      categoryLabel: 'Opportunities & Talent',
      description: 'Data collection, survey analysis, and structured research assistance for projects and assignments.',
      price: 'Negotiable',
      location: 'Bulawayo / Remote',
      postedDate: '2 hours ago'
    },
    {
      id: '2',
      title: 'Shared Tech Workspace Desk',
      category: 'assets',
      categoryLabel: 'Spaces & Assets',
      description: 'Quiet desk space with high-speed internet available for hourly or daily hire.',
      price: '$5 / day',
      location: 'Harare CBD',
      postedDate: '1 day ago'
    },
    {
      id: '3',
      title: 'Peer Learning & Assignment Review Exchange',
      category: 'exchange',
      categoryLabel: 'Community Exchange',
      description: 'Swap web development tutoring for academic writing assistance or research feedback.',
      price: 'Free Exchange',
      location: 'Online',
      postedDate: '3 days ago'
    }
  ];

  filteredListings: MarketplaceItem[] = [...this.listings];

  setCategory(category: string): void {
    this.selectedCategory = category;
    this.filterListings();
  }

  filterListings(): void {
    this.filteredListings = this.listings.filter(item => {
      const matchesCategory = this.selectedCategory === 'all' || item.category === this.selectedCategory;
      const matchesSearch = item.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                            item.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  selectListing(item: MarketplaceItem): void {
    console.log('Selected item:', item);
  }

  getWhatsAppInquiryUrl(itemTitle: string): string {
    const msg = `Hi! I am reaching out regarding the listing "${itemTitle}" on ISILO Link-Hub Marketplace.`;
    return 'https://wa.me/263779095453?text=' + encodeURIComponent(msg);
  }

  getDealerWhatsAppUrl(): string {
  const msg = 'Hi! I am reaching out to learn more about becoming a listed dealer/provider on ISILO Link-Hub.';
  return 'https://wa.me/263779095453?text=' + encodeURIComponent(msg);
}
}
