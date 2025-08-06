import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { HotelRepository } from '../../repositories/hotel.repository';

@Injectable({
  providedIn: 'root',
})
export class HotelDeleteUseCase implements UseCase<string, void> {
  constructor(private hotelRepository: HotelRepository) {}

  execute(hotelId: string): Observable<void> {
    return this.hotelRepository.delete(hotelId);
  }
}
