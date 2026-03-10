import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PrayerLetter } from '../models/prayer-letter.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PrayerLetterService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl;

  getPrayerLetter(year: number, month: number): Observable<PrayerLetter> {
    return this.http.get<PrayerLetter>(`${this.apiBaseUrl}/prayer-letters/${year}/${month}`);
  }
}
