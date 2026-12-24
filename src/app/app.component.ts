import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="site-header">
      <div class="wrap">
        <a class="brand" routerLink="/">
          <span class="brand-mark">B</span>
          <span class="brand-text">
            <strong>Blueprint Generator</strong>
            <span>من الـ blueprint لموقع شغال</span>
          </span>
        </a>
        <div class="header-actions">
          <span class="badge-soft badge-engine">v1 · بيشتغل في المتصفح</span>
        </div>
      </div>
    </header>

    <router-outlet />

    <footer class="site-footer">
      <div class="wrap">
        كل الحسابات في المتصفح — مفيش سيرفر ولا رفع ملفات لأي مكان
      </div>
    </footer>
  `
})
export class AppComponent {}
