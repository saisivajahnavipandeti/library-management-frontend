import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { Inject, PLATFORM_ID } from '@angular/core';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
})
export class AppComponent {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  isLoggedIn() {

    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('token');
    }

    return false;
  }

  logout() {

    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      location.href = '/login';
    }
  }
}
