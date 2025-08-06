import { NgModule } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ReservationRepository } from '../../../domain/repositories/reservation.repository';
import { ReservationImplementationRepository } from '../reservation/reservation-implementation.repository';
import { ReservationGetUseCase } from '../../../domain/usecases/reservation/reservation-get.usercase';
import { ReservationCreateUseCase } from '../../../domain/usecases/reservation/reservation-create.usercase';
import { ReservationDeleteUseCase } from '../../../domain/usecases/reservation/reservation-delete.usercase';

@NgModule({
  providers: [
    provideHttpClient(withFetch()),

    {
      provide: ReservationRepository,
      useClass: ReservationImplementationRepository,
    },

    { provide: ReservationCreateUseCase, useClass: ReservationCreateUseCase },
    { provide: ReservationGetUseCase, useClass: ReservationGetUseCase },
    { provide: ReservationDeleteUseCase, useClass: ReservationDeleteUseCase },
  ],
})
export class ReservationDataModule {}
