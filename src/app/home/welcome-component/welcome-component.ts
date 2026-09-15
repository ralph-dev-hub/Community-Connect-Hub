import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarouselSlide, BusinessArea, ChatMessage } from '../../models/welcome-models';
import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';




@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './welcome-component.html',
  styleUrls: ['./welcome-component.css']
})
export class WelcomeComponent implements OnInit, OnDestroy {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  constructor(private router: Router) { }

  // Chatbot State
  isChatOpen = false;
  userMessage = '';
  chatMessages: ChatMessage[] = [];

  slides: CarouselSlide[] = [
    {
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80',
      title: 'Trade & Civic Linkage Platform',
      subtitle: 'Bridging digital access, high-value asset trading, and talent matching across Africa.',
      badge: 'ISILO LINK HUB',
      primaryBtnText: 'Explore Marketplace',
      primaryBtnLink: '/home/marketplace-link-hub',
      secondaryBtnText: 'Our Packages',
      secondaryBtnAction: 'turnkey-section'
    },
    {
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1600&q=80',
      title: 'Turnkey Hardware & Software Solutions',
      subtitle: 'Empowering informal market syndicates, micro-enterprises, and educational institutions.',
      badge: 'HUB-IN-A-BOX',
      primaryBtnText: 'View Turnkey Kits',
      primaryBtnLink: '/home/hub-in-a-box-link-hub',
      secondaryBtnText: 'Contact Field Support',
      secondaryBtnAction: 'turnkey-section'
    },
    {
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1600&q=80',
      title: 'Verified Artisans & Capital Assets',
      subtitle: 'A secure, transparent marketplace for properties, machinery, and skilled professionals.',
      badge: 'TRUSTED MARKETPLACE',
      primaryBtnText: 'Browse Listings',
      primaryBtnLink: '/home/trade-civic-link-hub',
      secondaryBtnText: 'Explore Portfolios',
      secondaryBtnAction: 'business-areas'
    }
  ];

  currentSlide = 0;
  private carouselInterval: any;

  businessAreas: BusinessArea[] = [
    {
      icon: 'bi-people-fill',
      title: 'Opportunities & Talent Platform',
      description: 'Connecting verified skilled artisans, professionals, and gig workers with formal SME and household demand.',
      tags: ['Artisan Directory', 'Enterprise Jobs', 'Gig Engine']
    },
    {
      icon: 'bi-building-check',
      title: 'Spaces & Capital Assets',
      description: 'Eliminating fraud in high-value asset and property transactions with transparent verification.',
      tags: ['Real Estate Portal', 'Heavy Machinery', 'Land Stands']
    },
    {
      icon: 'bi-shop-window',
      title: 'Community Micro-Marketplace',
      description: 'High-frequency P2P classifieds empowering daily informal enterprise and barter exchanges.',
      tags: ['Merchant Storefronts', 'Zero-Cash Swaps', 'Local Trade']
    }
  ];

  ngOnInit(): void {
    this.startAutoScroll();
    this.initChatbot();
  }


  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      if (this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }
    } catch (err) { }
  }

  initChatbot(): void {
    this.chatMessages = [
      {
        sender: 'bot',
        text: 'Hello! 👋 Welcome to Isilo Link Hub. How can we assist you, your enterprise or institution today?',
        time: this.getFormattedTime(),
        options: [
          { label: '📦 Hub-in-a-Box Kits', action: 'hub_info' },
          { label: '🏫 School Portal & IDs', action: 'school_info' },
          { label: '🛒 Marketplace Services', action: 'market_info' },
          { label: '📞 Talk to Field Agent', action: 'agent_contact' }
        ]
      }
    ];
  }

  // --- OTHER COMPONENT METHODS ---
  navigateTo(event: Event, path: string | undefined): void {
    event.preventDefault();
    if (!path) return;
    this.router.navigateByUrl(path);
  }

  scrollToSection(targetClass: string): void {
    if (!targetClass) return;
    const targetElement = document.querySelector(`.${targetClass}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  toggleChat(): void {
    this.isChatOpen = !this.isChatOpen;
  }

  sendMessage(): void {
    if (!this.userMessage.trim()) return;

    const userText = this.userMessage;
    this.chatMessages.push({
      sender: 'user',
      text: userText,
      time: this.getFormattedTime()
    });

    this.userMessage = '';

    // Simulate Bot Response
    setTimeout(() => {
      this.handleBotReply(userText);
    }, 800);
  }

  handleOptionClick(action: string): void {
    switch (action) {
      case 'hub_info':
        this.addBotMessage('Our Hub-in-a-Box comes equipped with Starlink satellite broadband, rugged POS terminals, and payment integration.');
        break;
      case 'school_info':
        this.addBotMessage('The School Portal includes thermal Smart ID printing, attendance tracking, and automated WhatsApp parent updates.');
        break;
      case 'market_info':
        this.addBotMessage('Our marketplace links verified artisans, high-value assets, and community micro-enterprises.');
        break;
      case 'agent_contact':
        this.addBotMessage('You can reach our field techno-agent team directly at contact-us page or call +263 779 095 453.');
        break;
    }
  }

  private handleBotReply(text: string): void {
    const lower = text.toLowerCase();
    let reply = "Thank you for your message! Our Techno-Agent team will review this query shortly. Feel free to explore our options below:";

    if (lower.includes('school') || lower.includes('id')) {
      reply = "For schools, we offer turnkey Starlink connectivity, student Smart ID card printing, and an integrated portal.";
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('buy')) {
      reply = "Package pricing depends on installation scope and field deployment. Would you like to request a formal quote?";
    } else if (lower.includes('location') || lower.includes('where')) {
      reply = "We operate across regional hubs with on-site Youth Techno-Agents handling installation and support.";
    }

    this.addBotMessage(reply);
  }

  private addBotMessage(text: string): void {
    this.chatMessages.push({
      sender: 'bot',
      text: text,
      time: this.getFormattedTime()
    });
  }

  private getFormattedTime(): string {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  ngOnDestroy(): void {
    this.stopAutoScroll();
  }

  startAutoScroll(): void {
    this.carouselInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoScroll(): void {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
    }
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }



  contactUs(): void {
    this.router.navigate(['/contact-us']);
  }


}