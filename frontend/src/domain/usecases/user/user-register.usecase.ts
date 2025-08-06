import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { UserRepository } from '../../repositories/user.repository';
import { UserModel } from '../../models/user/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserRegisterUseCase
  implements
    UseCase<
      {
        fullname: string;
        phonenumber: string;
        email: string;
        age: number;
        password: string;
        username: string;
      },
      UserModel
    >
{
  constructor(private userRepository: UserRepository) {}

  execute(params: {
    fullname: string;
    phonenumber: string;
    email: string;
    age: number;
    password: string;
    username: string;
  }): Observable<UserModel> {
    const user: UserModel = {
      id: '',
      ...params,
      role: 'client',
    };

    return this.userRepository.create(user);
  }
}
