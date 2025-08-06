import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { UserRepository } from '../../repositories/user.repository';
import { UserModel } from '../../models/user/user.model';

@Injectable({
  providedIn: 'root',
})
export class GetUserProfileUseCase implements UseCase<string, UserModel> {
  constructor(private userRepository: UserRepository) {}

  execute(): Observable<UserModel> {
    return this.userRepository.getUser();
  }
}
