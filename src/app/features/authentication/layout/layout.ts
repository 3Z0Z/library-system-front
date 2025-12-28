import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { FooterComponent } from "@shared/components/footer-component/footer-component";

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    FooterComponent,
    RouterLink
  ],
  templateUrl: './layout.html',
})
export default class AuthLayout {

  public readonly router = inject(Router);

}
