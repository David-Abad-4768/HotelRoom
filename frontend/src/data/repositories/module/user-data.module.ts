import { NgModule } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { UserRepository } from '../../../domain/repositories/user.repository';
import { UserImplementationRepository } from '../user/user-implementation.repository';
import { UserRegisterUseCase } from '../../../domain/usecases/user/user-register.usecase';
import { UserLoginUseCase } from '../../../domain/usecases/user/user-login.usecase';
import { GetUserProfileUseCase } from '../../../domain/usecases/user/get-user-profile.usecase';

@NgModule({
  providers: [
    provideHttpClient(withFetch()),

    { provide: UserRepository, useClass: UserImplementationRepository },
    { provide: UserRegisterUseCase, useClass: UserRegisterUseCase },
    { provide: UserLoginUseCase, useClass: UserLoginUseCase },
    { provide: GetUserProfileUseCase, useClass: GetUserProfileUseCase },
  ],
})
export class UserDataModule {}
