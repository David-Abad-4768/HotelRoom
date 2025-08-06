import { Observable } from 'rxjs';

export abstract class BaseRepository<T> {
  abstract create(item: T): Observable<T>;
  abstract delete(id: string): Observable<void>;
  abstract get(id: string): Observable<T>;
  abstract getAll(): Observable<T[]>;
}
