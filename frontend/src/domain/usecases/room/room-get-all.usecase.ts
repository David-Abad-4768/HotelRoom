import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RoomsResponse } from '../../models/room/rooms-response.model';
import { RoomRepository } from '../../repositories/room.repository';
import { UseCase } from '../../base/use-case';

@Injectable({
  providedIn: 'root',
})
export class RoomGetAllUseCase
  implements
    UseCase<
      {
        hotelId: string;
        filters?: any;
        sortField?: string;
        sortOrder?: string;
        page?: number;
        limit?: number;
      },
      RoomsResponse
    >
{
  constructor(private roomRepository: RoomRepository) {}

  execute(params: {
    hotelId: string;
    filters?: any;
    sortField?: string;
    sortOrder?: string;
    page?: number;
    limit?: number;
  }): Observable<RoomsResponse> {
    return this.roomRepository.getAllRooms(
      params.hotelId,
      params.filters || {},
      params.sortField || undefined,
      params.sortOrder || undefined,
      params.page || 1,
      params.limit || 8,
    );
  }
}
