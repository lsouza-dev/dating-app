import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toast } from 'ngx-sonner';
import { themes } from '../theme';
import { BusyService } from '../../core/services/busy-service';
import { HasRole } from '../../shared/directives/has-role';

@Component({
  selector: 'app-nav',
  imports: [FormsModule, RouterLink, RouterLinkActive, HasRole],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav implements OnInit {
  protected accountService = inject(AccountService);
  protected creds: any = {};
  private router = inject(Router);
  protected busyService = inject(BusyService);
  protected selectedTheme = signal<string>(localStorage.getItem('theme') || 'light');
  protected themes = themes;
  protected loading = signal(false);

  ngOnInit(): void {
    document.documentElement.setAttribute('data-theme', this.selectedTheme());
  }

  login() {
    this.loading.set(true);
    this.accountService.login(this.creds).subscribe({
      next: (results) => {
        this.router.navigateByUrl('/members');
        this.creds = {};
        toast.success('Logged in successfully!');
      },
      error: (err) => {
        console.log(err);
        toast.error('Login error', {
          description: typeof err.error === 'string' ? err.error : 'Check your creds and try again',
        });
      },
      complete: () => {
        this.loading.set(false);
      },
    });
  }

  logout() {
    this.accountService.logout();
    this.router.navigateByUrl('/');
    toast.success('Logout successfully!');
  }

  handleChangeTheme() {
    if (this.selectedTheme() === 'light') {
      this.selectedTheme.set('dark');
    } else {
      this.selectedTheme.set('light');
    }

    localStorage.setItem('theme', this.selectedTheme());
    document.documentElement.setAttribute('data-theme', this.selectedTheme());
    const elem = document.activeElement as HTMLDivElement;
    if (elem) {
      elem.blur();
    }
  }

  handleSelectUserItem() {
    const elem = document.activeElement as HTMLDivElement;
    if (elem) {
      elem.blur();
    }
  }
}
