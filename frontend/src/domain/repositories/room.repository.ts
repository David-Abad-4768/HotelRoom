import { Observable } from 'rxjs';
import { RoomModel } from '../models/room/room.model';
import { BaseRepository } from './base.repository';
import { RoomsResponse } from '../models/room/rooms-response.model';

export abstract class RoomRepository extends BaseRepository<RoomModel> {
  abstract getAllRooms(
    hotelId: string,
    filters?: any,
    sortField?: string,
    sortOrder?: string,
    page?: number,
    limit?: number,
  ): Observable<RoomsResponse>;
}
