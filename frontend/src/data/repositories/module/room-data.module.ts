import { NgModule } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { RoomRepository } from '../../../domain/repositories/room.repository';
import { RoomImplementationRepository } from '../room/room-implementation.repository';
import { RoomGetUseCase } from '../../../domain/usecases/room/room-get.usercase';
import { RoomCreateUseCase } from '../../../domain/usecases/room/room-create.usercase';
import { RoomDeleteUseCase } from '../../../domain/usecases/room/room-delete.usercase';

@NgModule({
  providers: [
    provideHttpClient(withFetch()),

    { provide: RoomRepository, useClass: RoomImplementationRepository },

    { provide: RoomCreateUseCase, useClass: RoomCreateUseCase },
    { provide: RoomGetUseCase, useClass: RoomGetUseCase },
    { provide: RoomDeleteUseCase, useClass: RoomDeleteUseCase },
  ],
})
export class RoomDataModule {}
