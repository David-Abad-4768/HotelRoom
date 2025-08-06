import { Mapper } from '../../../../base/mapper';
import { RoomModel } from '../../../../domain/models/room/room.model';
import { RoomEntity } from '../entities/room-entity';

export class RoomRepositoryMapper extends Mapper<RoomEntity, RoomModel> {
  mapFrom(param: RoomEntity): RoomModel {
    return {
      ...param,
    };
  }

  mapTo(param: RoomModel): RoomEntity {
    const { id, ...rest } = param;
    return { id, ...rest };
  }
}
