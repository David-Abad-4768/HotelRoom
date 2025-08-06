import { UserModel } from '../models/user/user.model';
import { BaseRepository } from './base.repository';
import { Observable } from 'rxjs';

export abstract class UserRepository extends BaseRepository<UserModel> {
  abstract login(params: {
    username: string;
    password: string;
  }): Observable<{ message: string }>;
  abstract logout(): Observable<void>;
  abstract check(): Observable<void>;
  abstract getUser(): Observable<UserModel>;
}
