import { BaseRepository } from './base.repository';
import { HotelModel } from '../models/hotel/hotel.model';
import { HotelsResponse } from '../models/hotel/hotels-response.model';
import { Observable } from 'rxjs';

export abstract class HotelRepository extends BaseRepository<HotelModel> {
  abstract getAllHotels(
    filters?: any,
    sortField?: string,
    sortOrder?: string,
    page?: number,
    limit?: number,
  ): Observable<HotelsResponse>;
}
