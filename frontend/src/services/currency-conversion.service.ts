import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CurrencyConversionService {
  private baseUrl = 'https://api.frankfurter.app';

  constructor(private http: HttpClient) {}

  getConversionRate(from: string, to: string): Observable<number> {
    if (from === to) {
      return of(1);
    }
    const url = `${this.baseUrl}/latest?amount=1&from=${from}&to=${to}`;
    return this.http.get<any>(url).pipe(
      map((data) => data.rates[to]),
      catchError((error) => {
        console.error('Error al obtener la tasa de conversión:', error);
        return of(1);
      }),
    );
  }
}
