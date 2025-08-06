import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { RoomRepository } from '../../../domain/repositories/room.repository';
import { RoomModel } from '../../../domain/models/room/room.model';
import { RoomRepositoryMapper } from './mappers/room-repository.mapper';
import { RoomEntity } from './entities/room-entity';
import { environment } from '../../utils/environments/environment';
import { RoomsResponse } from '../../../domain/models/room/rooms-response.model';

@Injectable({
  providedIn: 'root',
})
export class RoomImplementationRepository extends RoomRepository {
  private mapper = new RoomRepositoryMapper();

  constructor(private http: HttpClient) {
    super();
  }

  create(item: RoomModel): Observable<RoomModel> {
    const entity = this.mapper.mapTo(item);
    return this.http
      .post<RoomEntity>(`${environment.baseUrl}/rooms`, entity)
      .pipe(
        map((response) => this.mapper.mapFrom(response)),
        catchError((error) => {
          console.error('Error en create:', error);
          throw error;
        }),
      );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${environment.baseUrl}/rooms/${id}`).pipe(
      catchError((error) => {
        console.error('Error en delete:', error);
        throw error;
      }),
    );
  }

  get(id: string): Observable<RoomModel> {
    return this.http.get<RoomEntity>(`${environment.baseUrl}/rooms/${id}`).pipe(
      map((response) => this.mapper.mapFrom(response)),
      catchError((error) => {
        console.error('Error en get:', error);
        throw error;
      }),
    );
  }

  getAll(): Observable<RoomModel[]> {
    return this.http.get<RoomEntity[]>(`${environment.baseUrl}/rooms`).pipe(
      map((response) => response.map((entity) => this.mapper.mapFrom(entity))),
      catchError((error) => {
        console.error('Error en getAll:', error);
        throw error;
      }),
    );
  }

  getAllRooms(
    hotelId: string,
    filters: any = {},
    sortField: string | null = null,
    sortOrder: string | null = null,
    page: number = 1,
    limit: number = 8,
  ): Observable<RoomsResponse> {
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

    params = params.append('hotelId', hotelId);

    return this.http
      .get<{
        error: boolean;
        data: { rooms: RoomEntity[]; pagination: any };
      }>(`${environment.baseUrl}/rooms`, { params })
      .pipe(
        map((response) => {
          return {
            rooms: (response.data.rooms || []).map((entity) =>
              this.mapper.mapFrom(entity),
            ),
            pagination: response.data.pagination,
          };
        }),
        catchError((error) => {
          console.error('Error en getAllRooms:', error);
          throw error;
        }),
      );
  }
}
