import { Injectable, signal } from '@angular/core';
import { CurrencyConversionService } from './currency-conversion.service';

@Injectable({
  providedIn: 'root',
})
export class MoneyService {
  public selectedCurrency = signal<string>('MXN');
  public conversionRate = signal<number>(1);

  constructor(private conversionService: CurrencyConversionService) {}

  setCurrency(newCurrency: string) {
    this.selectedCurrency.set(newCurrency);
    this.conversionService.getConversionRate('MXN', newCurrency).subscribe({
      next: (rate: number) => this.conversionRate.set(rate),
      error: () => this.conversionRate.set(1),
    });
  }
}
