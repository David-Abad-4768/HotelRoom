import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { RoomRepository } from '../../repositories/room.repository';

@Injectable({
  providedIn: 'root',
})
export class RoomDeleteUseCase implements UseCase<string, void> {
  constructor(private roomRepository: RoomRepository) { }

  execute(roomId: string): Observable<void> {
    return this.roomRepository.delete(roomId);
  }
}
