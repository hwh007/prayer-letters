export interface PrayerLetter {
  id: number;
  year: number;
  month: number;
  title: string;
  htmlContent: string;
  author?: string;
  publishedAt?: string;
}
