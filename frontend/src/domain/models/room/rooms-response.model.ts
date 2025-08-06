import { RoomModel } from './room.model';

export interface RoomsResponse {
  rooms: RoomModel[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
