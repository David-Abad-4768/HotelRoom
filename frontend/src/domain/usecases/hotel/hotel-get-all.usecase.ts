import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { HotelRepository } from '../../repositories/hotel.repository';
import { HotelsResponse } from '../../models/hotel/hotels-response.model';
import { GetHotelsParams } from './get/get-hotels-params.model';

@Injectable({
  providedIn: 'root',
})
export class HotelGetAllUseCase
  implements UseCase<GetHotelsParams, HotelsResponse>
{
  constructor(private hotelRepository: HotelRepository) {}

  execute(params: GetHotelsParams): Observable<HotelsResponse> {
    return this.hotelRepository.getAllHotels(
      params.filters || {},
      params.sortField || undefined,
      params.sortOrder || undefined,
      params.page || 1,
      params.limit || 10,
    );
  }
}
