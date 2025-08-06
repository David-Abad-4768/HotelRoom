import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { HotelRepository } from '../../repositories/hotel.repository';
import { HotelModel } from '../../models/hotel/hotel.model';

@Injectable({
  providedIn: 'root',
})
export class HotelCreateUseCase
  implements
    UseCase<
      {
        name: string;
        location: string;
        stars: number;
        description: string;
        image: string;
      },
      HotelModel
    >
{
  constructor(private hotelRepository: HotelRepository) {}

  execute(params: {
    name: string;
    location: string;
    stars: number;
    description: string;
    image: string;
  }): Observable<HotelModel> {
    const hotel: HotelModel = {
      id: '',
      ...params,
    };

    return this.hotelRepository.create(hotel);
  }
}
