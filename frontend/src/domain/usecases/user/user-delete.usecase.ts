import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { UserRepository } from '../../repositories/user.repository';

@Injectable({
  providedIn: 'root',
})
export class UserDeleteUseCase implements UseCase<string, void> {
  constructor(private userRepository: UserRepository) { }

  execute(userId: string): Observable<void> {
    return this.userRepository.delete(userId);
  }
}
