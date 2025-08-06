import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { RoomRepository } from '../../repositories/room.repository';
import { RoomModel } from '../../models/room/room.model';

@Injectable({
  providedIn: 'root',
})
export class RoomCreateUseCase
  implements
    UseCase<
      {
        type: string;
        capacity: string;
        price: number;
        quantity: number;
        description: string;
        image: string;
        hotelid: string;
      },
      RoomModel
    >
{
  constructor(private roomRepository: RoomRepository) {}

  execute(params: {
    type: string;
    capacity: string;
    price: number;
    quantity: number;
    description: string;
    image: string;
    hotelid: string;
  }): Observable<RoomModel> {
    const room: RoomModel = {
      id: '',
      ...params,
    };

    return this.roomRepository.create(room);
  }
}
