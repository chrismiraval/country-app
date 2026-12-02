import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';

import { Country } from '../interfaces/country';

@Injectable({ providedIn: 'root' })
export class CountriesService {
  private api_key: string = 'rc_live_c78cb8b4896841beae1fe56ec05f393b';

  constructor(private http: HttpClient) {}

  searchCapital(term: string): Observable<Country[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.api_key}`,
    });
    const params = new HttpParams()
      .set('q', term)
      .set(
        'response_fields',
        'names.common,capitals,codes.alpha_2,flag,population,region,limit=100',
      );

    return this.http
      .get<{
        data: { objects: Country[]; meta: any };
      }>('https://api.restcountries.com/countries/v5', { headers, params })
      .pipe(
        map((res) => res.data.objects), // ← extraes el array real
        catchError(() => of([])),
      );
  }

  searchCountry(term: string): Observable<Country | null> {
    const code = term.trim().toUpperCase();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.api_key}`,
    });
    const params = new HttpParams()
      .set('q', code)
      .set(
        'response_fields',
        'names.common,capitals,codes.alpha_2,flag,population,region',
      )
      .set('limit', '100');

    return this.http
      .get<{
        data: { objects: Country[]; meta: any };
      }>('https://api.restcountries.com/countries/v5', { headers, params })
      .pipe(
        map((res) => res.data.objects),
        map(
          (countries) =>
            countries.find(
              (country) => country.codes.alpha_2.toUpperCase() === code,
            ) ?? null,
        ),
        catchError(() => of(null)),
      );
  }
}
