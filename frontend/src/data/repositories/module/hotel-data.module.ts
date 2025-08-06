import { NgModule } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { HotelRepository } from '../../../domain/repositories/hotel.repository';
import { HotelImplementationRepository } from '../hotel/hotel-implementation.repository';
import { HotelGetUseCase } from '../../../domain/usecases/hotel/hotel-get.usercase';
import { HotelCreateUseCase } from '../../../domain/usecases/hotel/hotel-create.usercase';
import { HotelDeleteUseCase } from '../../../domain/usecases/hotel/hotel-delete.usercase';
import { HotelGetAllUseCase } from '../../../domain/usecases/hotel/hotel-get-all.usecase';

@NgModule({
  providers: [
    provideHttpClient(withFetch()),

    { provide: HotelRepository, useClass: HotelImplementationRepository },
    { provide: HotelCreateUseCase, useClass: HotelCreateUseCase },
    { provide: HotelGetUseCase, useClass: HotelGetUseCase },
    { provide: HotelDeleteUseCase, useClass: HotelDeleteUseCase },
    { provide: HotelGetAllUseCase, useClass: HotelGetAllUseCase },
  ],
})
export class HotelDataModule {}
