import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { UserRepository } from '../../repositories/user.repository';

@Injectable({
  providedIn: 'root',
})
export class UserLoginUseCase
  implements
    UseCase<{ username: string; password: string }, { message: string }>
{
  constructor(private userRepository: UserRepository) {}

  execute(params: {
    username: string;
    password: string;
  }): Observable<{ message: string }> {
    return this.userRepository.login(params);
  }
}
