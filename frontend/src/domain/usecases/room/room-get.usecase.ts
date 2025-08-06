import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { RoomRepository } from '../../repositories/room.repository';
import { RoomModel } from '../../models/room/room.model';

@Injectable({
  providedIn: 'root',
})
export class RoomGetUseCase implements UseCase<string, RoomModel> {
  constructor(private roomRepository: RoomRepository) {}

  execute(roomId: string): Observable<RoomModel> {
    return this.roomRepository.get(roomId);
  }
}
