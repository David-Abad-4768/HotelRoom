import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { UserRepository } from '../../../domain/repositories/user.repository';
import { UserModel } from '../../../domain/models/user/user.model';
import { UserRepositoryMapper } from './mappers/user-repository.mapper';
import { UserEntity } from './entities/user-entity';
import { environment } from '../../utils/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserImplementationRepository extends UserRepository {
  private mapper = new UserRepositoryMapper();

  constructor(private http: HttpClient) {
    super();
  }

  create(item: UserModel): Observable<UserModel> {
    const { role, ...payload } = item;
    return this.http
      .post<{ error: boolean }>(`${environment.baseUrl}/users`, payload, {
        withCredentials: true,
      })
      .pipe(
        map((response) => {
          if (!response.error) {
            return { ...item, id: item.id || '' };
          } else {
            throw new Error('Error en el registro');
          }
        }),
        catchError((error) => {
          console.error('Error in create:', error);
          throw error;
        }),
      );
  }

  delete(id: string): Observable<void> {
    return this.http
      .delete<void>(`${environment.baseUrl}/users/${id}`, {
        withCredentials: true,
      })
      .pipe(
        catchError((error) => {
          console.error('Error in delete:', error);
          throw error;
        }),
      );
  }

  get(): Observable<UserModel> {
    return this.http
      .get<UserEntity>(`${environment.baseUrl}/users`, {
        withCredentials: true,
      })
      .pipe(
        map((response) => this.mapper.mapFrom(response)),
        catchError((error) => {
          console.error('Error in get:', error);
          throw error;
        }),
      );
  }

  getAll(): Observable<UserModel[]> {
    return this.http
      .get<UserEntity[]>(`${environment.baseUrl}/users/all`, {
        withCredentials: true,
      })
      .pipe(
        map((response) =>
          response.map((entity) => this.mapper.mapFrom(entity)),
        ),
        catchError((error) => {
          console.error('Error in getAll:', error);
          throw error;
        }),
      );
  }

  login(params: {
    username: string;
    password: string;
  }): Observable<{ message: string }> {
    return this.http
      .post<{
        error: boolean;
        data: { message: string };
      }>(`${environment.baseUrl}/auth/login`, params, { withCredentials: true })
      .pipe(
        map((response) => {
          if (!response || response.error) {
            throw new Error('Login failed');
          }
          return response.data;
        }),
        catchError((error) => {
          console.error('❌ Error en login:', error);
          throw error;
        }),
      );
  }

  getUser(): Observable<UserModel> {
    return this.http
      .get<{ error: boolean; data: UserEntity }>(
        `${environment.baseUrl}/users`,
        {
          withCredentials: true,
        },
      )
      .pipe(
        map((response) => {
          console.log('🔹 Raw backend response:', response);

          if (!response || response.error || !response.data) {
            throw new Error('Invalid or missing user data');
          }

          return this.mapper.mapFrom(response.data);
        }),
        catchError((error) => {
          console.error('❌ Error in getUser:', error);
          throw error;
        }),
      );
  }

  logout(): Observable<void> {
    return this.http
      .post<void>(
        `${environment.baseUrl}/auth/logout`,
        {},
        {
          withCredentials: true,
        },
      )
      .pipe(
        catchError((error) => {
          console.error('Error in logout:', error);
          throw error;
        }),
      );
  }

  check(): Observable<void> {
    return this.http
      .post<void>(
        `${environment.baseUrl}/auth/check`,
        {},
        { withCredentials: true },
      )
      .pipe(
        catchError((error) => {
          console.error('Error in check:', error);
          throw error;
        }),
      );
  }
}
