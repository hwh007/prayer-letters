import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { PrayerLetterService } from './services/prayer-letter.service';
import { PrayerLetter } from './models/prayer-letter.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  loading = false;
  error = '';
  selectedYear = 2026;
  selectedMonth = 2;
  prayerLetter: PrayerLetter | null = null;
  safeHtml: SafeHtml = '';

  constructor(
    private readonly prayerLetterService: PrayerLetterService,
    private readonly sanitizer: DomSanitizer
  ) {
    this.loadPrayerLetter();
  }

  loadPrayerLetter(): void {
    this.loading = true;
    this.error = '';

    this.prayerLetterService.getPrayerLetter(this.selectedYear, this.selectedMonth).subscribe({
      next: (response) => {
        this.prayerLetter = response;
        this.safeHtml = this.sanitizer.bypassSecurityTrustHtml(response.htmlContent);
        this.loading = false;
      },
      error: () => {
        this.error = '無法讀取代禱信，請稍後再試。';
        this.loading = false;
      }
    });
  }

  selectMonth(month: number): void {
    this.selectedMonth = month;
    this.loadPrayerLetter();
  }
}
