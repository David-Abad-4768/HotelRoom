import { HotelModel } from './hotel.model';

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface HotelsResponse {
  hotels: HotelModel[];
  pagination: Pagination;
}
