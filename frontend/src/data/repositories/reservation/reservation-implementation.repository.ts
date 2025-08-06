import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { ReservationRepository } from '../../../domain/repositories/reservation.repository';
import { ReservationModel } from '../../../domain/models/reservation/reservation.model';
import { ReservationRepositoryMapper } from './mappers/reservation-repository.mapper';
import { ReservationEntity } from './entities/reservation-entity';
import { environment } from '../../utils/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ReservationImplementationRepository extends ReservationRepository {
  private mapper = new ReservationRepositoryMapper();

  constructor(private http: HttpClient) {
    super();
  }

  create(item: ReservationModel): Observable<ReservationModel> {
    const entity = this.mapper.mapTo(item);
    return this.http
      .post<ReservationEntity>(`${environment.baseUrl}/reservations`, entity, {
        withCredentials: true,
      })
      .pipe(
        map((response) => this.mapper.mapFrom(response)),
        catchError((error) => {
          console.error('Error en create:', error);
          throw error;
        }),
      );
  }

  delete(id: string): Observable<void> {
    return this.http
      .delete<void>(`${environment.baseUrl}/reservations/${id}`, {
        withCredentials: true,
      })
      .pipe(
        catchError((error) => {
          console.error('Error en delete:', error);
          throw error;
        }),
      );
  }

  get(id: string): Observable<ReservationModel> {
    return this.http
      .get<ReservationEntity>(`${environment.baseUrl}/reservations/${id}`)
      .pipe(
        map((response) => this.mapper.mapFrom(response)),
        catchError((error) => {
          console.error('Error en get:', error);
          throw error;
        }),
      );
  }

  getAll(): Observable<ReservationModel[]> {
    return this.http
      .get<ReservationEntity[]>(`${environment.baseUrl}/reservations`)
      .pipe(
        map((response) =>
          response.map((entity) => this.mapper.mapFrom(entity)),
        ),
        catchError((error) => {
          console.error('Error en getAll:', error);
          throw error;
        }),
      );
  }

  getAllByUser(userId: string): Observable<ReservationModel[]> {
    return this.http
      .get<{
        error: boolean;
        data: ReservationEntity[];
      }>(`${environment.baseUrl}/reservations/all/${userId}`, {
        withCredentials: true,
      })
      .pipe(
        map((response) => {
          if (response.error || !response.data) {
            throw new Error('Error al obtener reservaciones del usuario');
          }
          return response.data.map((entity) => this.mapper.mapFrom(entity));
        }),
        catchError((error) => {
          console.error('Error en getAllByUser:', error);
          throw error;
        }),
      );
  }
}
