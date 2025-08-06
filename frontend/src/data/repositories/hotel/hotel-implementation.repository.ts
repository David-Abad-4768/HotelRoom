import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { HotelRepository } from '../../../domain/repositories/hotel.repository';
import { HotelModel } from '../../../domain/models/hotel/hotel.model';
import { HotelRepositoryMapper } from './mappers/hotel-repository.mapper';
import { HotelEntity } from './entities/hotel-entity';
import { environment } from '../../utils/environments/environment';
import { HotelsResponse } from '../../../domain/models/hotel/hotels-response.model';

@Injectable({
  providedIn: 'root',
})
export class HotelImplementationRepository extends HotelRepository {
  private mapper = new HotelRepositoryMapper();

  constructor(private http: HttpClient) {
    super();
  }

  create(item: HotelModel): Observable<HotelModel> {
    const entity = this.mapper.mapTo(item);
    return this.http
      .post<HotelEntity>(`${environment.baseUrl}/hotels`, entity)
      .pipe(
        map((response) => this.mapper.mapFrom(response)),
        catchError((error) => {
          console.error('Error en create:', error);
          throw error;
        }),
      );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${environment.baseUrl}/hotels/${id}`).pipe(
      catchError((error) => {
        console.error('Error en delete:', error);
        throw error;
      }),
    );
  }

  get(id: string): Observable<HotelModel> {
    return this.http
      .get<HotelEntity>(`${environment.baseUrl}/hotels/${id}`)
      .pipe(
        map((response) => this.mapper.mapFrom(response)),
        catchError((error) => {
          console.error('Error en get:', error);
          throw error;
        }),
      );
  }

  getAll(): Observable<HotelModel[]> {
    return this.http.get<HotelEntity[]>(`${environment.baseUrl}/hotels`).pipe(
      map((response) => response.map((entity) => this.mapper.mapFrom(entity))),
      catchError((error) => {
        console.error('Error en getAll:', error);
        throw error;
      }),
    );
  }

  getAllHotels(
    filters: any = {},
    sortField: string | null = null,
    sortOrder: string | null = null,
    page: number = 1,
    limit: number = 10,
  ): Observable<HotelsResponse> {
    let params = new HttpParams();

    if (sortField) {
      params = params.append('sortField', sortField);
    }
    if (sortOrder) {
      params = params.append('sortOrder', sortOrder);
    }
    params = params.append('page', page.toString());
    params = params.append('limit', limit.toString());

    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        params = params.append(key, filters[key]);
      }
    });

    return this.http
      .get<{
        error: boolean;
        data: { hotels: HotelEntity[]; pagination: any };
      }>(`${environment.baseUrl}/hotels`, { params })
      .pipe(
        map((response) => ({
          hotels: (response.data.hotels || []).map((entity) =>
            this.mapper.mapFrom(entity),
          ),
          pagination: response.data.pagination,
        })),
        catchError((error) => {
          console.error('Error en getAllHotels:', error);
          throw error;
        }),
      );
  }
}
