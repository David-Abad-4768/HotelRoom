import { Mapper } from '../../../../base/mapper';
import { ReservationModel } from '../../../../domain/models/reservation/reservation.model';
import { ReservationEntity } from '../entities/reservation-entity';

export class ReservationRepositoryMapper extends Mapper<
  ReservationEntity,
  ReservationModel
> {
  mapFrom(entity: ReservationEntity): ReservationModel {
    return {
      id: entity._id,
      startdate: entity.startdate,
      enddate: entity.enddate,
      totalprice: entity.totalprice,
      namereservation: entity.namereservation,
      lastnamereservation: entity.lastnamereservation,
      email: entity.email,
      phone: entity.phone,
      userid: entity.userid,
      roomid: entity.roomid,
    };
  }

  mapTo(model: ReservationModel): ReservationEntity {
    return {
      _id: model.id,
      startdate: model.startdate,
      enddate: model.enddate,
      totalprice: model.totalprice,
      namereservation: model.namereservation,
      lastnamereservation: model.lastnamereservation,
      email: model.email,
      phone: model.phone,
      userid: model.userid,
      roomid: model.roomid,
    };
  }
}
