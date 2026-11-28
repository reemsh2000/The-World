import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

// Country data is bundled with the app (src/assets/countries.json), so the
// app no longer depends on the retired REST Countries v3.1 API.
@Injectable({
  providedIn: 'root',
})
export class CountriesDataService {
  private countries$: Observable<any[]>;

  constructor(private http: HttpClient) {
    this.countries$ = this.http
      .get<any[]>('assets/countries.json')
      .pipe(shareReplay(1));
  }

  getAllCountries(): Observable<any[]> {
    return this.countries$;
  }

  // Exact name match first, then partial matches (like the old /name endpoint)
  getCountryInfo(country: string): Observable<any[]> {
    const term = (country || '').trim().toLowerCase();
    return this.countries$.pipe(
      map((countries) => {
        const exact = countries.filter(
          (c) =>
            c.name.common.toLowerCase() === term ||
            c.name.official.toLowerCase() === term
        );
        if (exact.length) return exact;
        return countries.filter(
          (c) =>
            c.name.common.toLowerCase().includes(term) ||
            c.name.official.toLowerCase().includes(term)
        );
      })
    );
  }

  getRegionCountries(region: string): Observable<any[]> {
    const term = (region || '').toLowerCase();
    return this.countries$.pipe(
      map((countries) => countries.filter((c) => c.region.toLowerCase() === term))
    );
  }

  getCounriesByAlpha(code: string): Observable<any[]> {
    const term = (code || '').toUpperCase();
    return this.countries$.pipe(
      map((countries) => countries.filter((c) => c.cca3 === term || c.cca2 === term))
    );
  }
}
