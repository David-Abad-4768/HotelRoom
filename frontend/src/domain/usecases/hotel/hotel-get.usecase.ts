import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { HotelRepository } from '../../repositories/hotel.repository';
import { HotelModel } from '../../models/hotel/hotel.model';

@Injectable({
  providedIn: 'root',
})
export class HotelGetUseCase implements UseCase<string, HotelModel> {
  constructor(private hotelRepository: HotelRepository) {}

  execute(hotelId: string): Observable<HotelModel> {
    return this.hotelRepository.get(hotelId);
  }
}
