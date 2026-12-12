import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TeamComponent } from './team/team.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive,TeamComponent],
  template: `
    <div class="top-strip">
      <div class="container top-strip-inner">
        <span><i class="bi bi-telephone-fill"></i> 7989573668</span>
        <span><i class="bi bi-geo-alt-fill"></i> Jalandhar, Punjab, India</span>
      </div>
    </div>

    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" routerLink="/" aria-label="Divyang Care Rainbow Foundation home">
          <span class="brand-mark"><i class="bi bi-rainbow"></i></span>
          <span class="brand-copy">
            <strong>DIVYANG CARE</strong>
            <b>RAINBOW FOUNDATION</b>
            <small>CARE · REHABILITATE · EMPOWER · INCLUDE</small>
          </span>
        </a>
        <nav class="main-nav" [class.mobile-open]="mobileOpen" aria-label="Main navigation">
          <a class="home-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" aria-label="Home"><i class="bi bi-house-door-fill"></i></a>
          <a routerLink="/about" routerLinkActive="active"><i class="bi bi-people-fill"></i><span>About Us</span></a>
          <a routerLink="/team-members" routerLinkActive="active"><i class="bi bi-person-hearts"></i><span>Team Members</span></a>
          <a routerLink="/donors" routerLinkActive="active"><i class="bi bi-heart-fill"></i><span>Donors</span></a>
          <a routerLink="/vision" routerLinkActive="active"><i class="bi bi-bullseye"></i><span>Aim &amp; Vision</span></a>
          <div class="nav-dropdown" routerLinkActive="active" [class.active]="isServicesRoute()">
            <a class="dropdown-toggle" routerLink="/services/hearing-audiology" (click)="closeMobileMenu()">
              <i class="bi bi-gear-fill"></i><span>Services</span><i class="bi bi-chevron-down chevron"></i>
            </a>
            <div class="dropdown-menu">
              <a routerLink="/services/hearing-audiology" (click)="closeMobileMenu()">Hearing Tests &amp; Audiology</a>
              <a routerLink="/services/speech-language" (click)="closeMobileMenu()">Speech, Language &amp; Communication</a>
              <a routerLink="/services/occupational-therapy" (click)="closeMobileMenu()">Occupational Therapy</a>
              <a routerLink="/services/aba-behavioural" (click)="closeMobileMenu()">ABA &amp; Behavioural Support</a>
              <a routerLink="/services/special-education" (click)="closeMobileMenu()">Special Education</a>
              <a routerLink="/services/cochlear-implant" (click)="closeMobileMenu()">Cochlear Implant Support</a>
              <a routerLink="/services/hearing-aids" (click)="closeMobileMenu()">Hearing Aids &amp; Hearing-care</a>
            </div>
          </div>
          <a routerLink="/activity" routerLinkActive="active"><i class="bi bi-trophy-fill"></i><span>Activity &amp; Achievement</span></a>
          <a routerLink="/contact" routerLinkActive="active"><i class="bi bi-telephone-fill"></i><span>Contact Us</span></a>
          <a class="donate-nav" routerLink="/donate"><i class="bi bi-heart"></i><span>Donate Us</span></a>
        </nav>
        <button class="menu-toggle" type="button" (click)="mobileOpen = !mobileOpen" [attr.aria-expanded]="mobileOpen" aria-label="Toggle navigation">
          <i class="bi" [class.bi-list]="!mobileOpen" [class.bi-x-lg]="mobileOpen"></i>
        </button>
      </div>
    </header>

    <main><router-outlet /></main>

    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a class="footer-brand" routerLink="/">DIVYANG CARE RAINBOW FOUNDATION</a>
          <p>Care with compassion. Rehabilitation with purpose. Inclusion with dignity.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <a routerLink="/about">About Us</a><a routerLink="/team">Our Team</a><a routerLink="/vision">Aim &amp; Vision</a><a routerLink="/activity">Activities</a>
        </div>
        <div>
          <h3>Contact</h3>
          <p>Near Football Chowk, Opposite Ganga Hospital,<br>Jalandhar – 144001, Punjab, India</p>
          <a href="tel:7989573668">7989573668</a>
        </div>
      </div>
      <div class="footer-bottom"><div class="container">© {{ currentYear }} Divyang Care Rainbow Foundation. All rights reserved.</div></div>
    </footer>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  mobileOpen = false;
  currentYear = new Date().getFullYear();
  closeMobileMenu(): void { this.mobileOpen = false; }
  isServicesRoute(): boolean { return typeof window !== 'undefined' && window.location.pathname.startsWith('/services/'); }
}
