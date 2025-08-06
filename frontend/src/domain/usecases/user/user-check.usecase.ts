import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { UserRepository } from '../../repositories/user.repository';

@Injectable({
  providedIn: 'root',
})
export class UserCheckUseCase implements UseCase<void, void> {
  constructor(private userRepository: UserRepository) {}

  execute(): Observable<void> {
    return this.userRepository.check();
  }
}
