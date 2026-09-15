import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeNavBarComponent } from '../home-nav-bar-component/home-nav-bar-component';
import { HttpClientModule } from '@angular/common/http';
import { VacanciesService } from '../../services/vacancies.service';
import { Vacancy, NetworkMember } from '../../models/trade-linkages';



@Component({
  selector: 'app-link-hub-component',
  standalone: true,
  imports: [CommonModule, FormsModule, HomeNavBarComponent, HttpClientModule],
  providers: [VacanciesService],
  templateUrl: './link-hub-component.html',
  styleUrl: './link-hub-component.css',
})
export class LinkHubComponent implements OnInit {

  members: NetworkMember[] = [];
  isLoadingMembers = true;

  private fallbackMembers: NetworkMember[] = [
    {
      id: '1',
      name: 'Ralph Makuyana',
      title: 'Data & Market Research Specialist',
      role: 'research',
      phone: '+263779095453',
      ratings: 5.0,
      bio: 'Providing data collection, structured market analysis, and academic research support.',
      skills: ['Data Analytics', 'Market Research', 'Academic Writing'],
      location: 'Bulawayo'
    }
  ];

  searchQuery: string = '';
  activeTab: 'members' | 'jobs' = 'jobs';
  layoutMode: 'grid' | 'list' = 'grid';
  jobs: Vacancy[] = [];
  isLoadingJobs = true;

  // Modal State
  selectedJob: Vacancy | null = null;
  isModalOpen: boolean = false;

  // Pagination State
  currentPage: number = 1;
  pageSize: number = 6;

  private fallbackVacancies: Vacancy[] = [
    {
      id: 'j1',
      title: 'Frontend Angular Developer',
      company: 'Isilo Link Hub Tech',
      category: 'Software Development',
      location: 'Harare / Remote',
      type: 'Contract',
      salary: '$600 - $1000 / mo',
      description: 'Looking for an Angular dev skilled in standalone components, NgRx, and Bootstrap 5.',
      responsibilities: '1. Develop responsive UI components in Angular.\n2. Integrate RESTful APIs and state management using NgRx.\n3. Collaborate with backend developers and designers.',
      qualifications: '1. Bachelor degree in Computer Science, IT, or related field.\n2. 2+ years of hands-on experience with Angular and TypeScript.\n3. Proficiency in Bootstrap 5 and CSS frameworks.',
      submission_steps: '1. Click "Visit Company Website" below.\n2. Review full vacancy details on the official employer site.\n3. Submit your application and CV directly to the hiring employer.',
      posted_date: '1 day ago',
      source_url: 'https://isilolinkhub.co.zw',
      status: 'active',
      created_at: 1726178766000
    }
  ];


  filteredMembers: NetworkMember[] = [];
  filteredJobs: Vacancy[] = [];

  constructor(private vacanciesService: VacanciesService) { }

  ngOnInit(): void {
    this.filteredMembers = [...this.members];
    this.loadVacancies();
    this.loadArtisans();
  }

  loadVacancies(): void {
    this.isLoadingJobs = true;
    this.vacanciesService.getVacancies().subscribe({
      next: (data) => {
        this.jobs = data && data.length > 0 ? data : this.fallbackVacancies;
        this.filteredJobs = [...this.jobs];
        this.isLoadingJobs = false;
      },
      error: () => {
        this.jobs = this.fallbackVacancies;
        this.filteredJobs = [...this.jobs];
        this.isLoadingJobs = false;
      }
    });
  }

  loadArtisans(): void {
    this.isLoadingMembers = true;
    this.vacanciesService.getArtisans().subscribe({
      next: (data) => {
        this.members = data && data.length > 0 ? data : this.fallbackMembers;
        this.filteredMembers = [...this.members];
        this.isLoadingMembers = false;
      },
      error: () => {
        this.members = this.fallbackMembers;
        this.filteredMembers = [...this.members];
        this.isLoadingMembers = false;
      }
    });
  }

  // Helper to safely handle skills whether string or array comes from backend
  getSkillArray(skills: string[] | string): string[] {
    if (Array.isArray(skills)) return skills;
    if (typeof skills === 'string') return skills.split(',').map(s => s.trim());
    return [];
  }

  // --- MODAL & DATA ACCESS HELPERS ---

  openJobModal(job: Vacancy): void {
    this.selectedJob = job;
    this.isModalOpen = true;
    document.body.classList.add('modal-open');
  }

  closeJobModal(): void {
    this.isModalOpen = false;
    this.selectedJob = null;
    document.body.classList.remove('modal-open');
  }

  /**
   * Splits string into clean list items and strips existing step numbering if present
   */
  parseListItems(value: string | undefined | null): string[] {
    if (!value || typeof value !== 'string' || !value.trim()) {
      return [];
    }

    // 1. If string contains line breaks (\n)
    if (value.includes('\n')) {
      return value
        .split(/\r?\n/)
        .map(item => item.replace(/^\d+[\.\)]\s*/, '').trim())
        .filter(item => item.length > 0);
    }

    // 2. If string is a single paragraph, return it as a 1-item array
    return [value.trim()];
  }

  getStatusBadgeClass(status: string | undefined): string {
    switch (status?.toLowerCase()) {
      case 'open':
      case 'active':
        return 'bg-success-subtle text-success border-success';
      case 'closed':
      case 'inactive':
        return 'bg-danger-subtle text-danger border-danger';
      case 'pending':
        return 'bg-warning-subtle text-warning border-warning';
      default:
        return 'bg-secondary-subtle text-secondary border-secondary';
    }
  }

  getCompanyWebsiteUrl(job: Vacancy | null): string {
    if (!job || !job.source_url || job.source_url.trim() === '') return '#';
    return job.source_url.startsWith('http') ? job.source_url : `https://${job.source_url}`;
  }

  // --- PAGINATION GETTERS ---

  get paginatedMembers(): NetworkMember[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredMembers.slice(startIndex, startIndex + this.pageSize);
  }

  get paginatedJobs(): Vacancy[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredJobs.slice(startIndex, startIndex + this.pageSize);
  }

  get totalPages(): number {
    const totalItems = this.activeTab === 'members'
      ? this.filteredMembers.length
      : this.filteredJobs.length;
    return Math.ceil(totalItems / this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // --- ACTIONS ---

  setActiveTab(tab: 'members' | 'jobs'): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.filterData();
  }

  setLayout(mode: 'grid' | 'list'): void {
    this.layoutMode = mode;
  }

  filterData(): void {
    this.currentPage = 1;
    const query = this.searchQuery.toLowerCase().trim();

    this.filteredMembers = this.members.filter(m => {
      const skillList = Array.isArray(m.skills)
        ? m.skills
        : (typeof m.skills === 'string' ? m.skills.split(',').map(s => s.trim()) : []);

      return m.name.toLowerCase().includes(query) ||
        m.title.toLowerCase().includes(query) ||
        skillList.some(s => s.toLowerCase().includes(query));
    });
  }

  getConnectWhatsAppUrl(memberName: string): string {
    const msg = `Hi! I am reaching out through ISILO Link-Hub to connect with ${memberName}.`;
    return 'https://wa.me/263779095453?text=' + encodeURIComponent(msg);
  }
}