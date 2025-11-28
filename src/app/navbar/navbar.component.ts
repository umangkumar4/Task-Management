import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  scrolled = false;
  menuOpen = false;

  constructor(public auth: AuthService, private router: Router) {}

  // Detect scroll
  @HostListener('window:scroll', [])
  onWindowScroll() {
   // this.scrolled = window.scrollY > 50;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
