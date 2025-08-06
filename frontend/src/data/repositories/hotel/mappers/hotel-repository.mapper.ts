import { Mapper } from '../../../../base/mapper';
import { HotelModel } from '../../../../domain/models/hotel/hotel.model';
import { HotelEntity } from '../entities/hotel-entity';

export class HotelRepositoryMapper extends Mapper<HotelEntity, HotelModel> {
  mapFrom(param: HotelEntity): HotelModel {
    return {
      id: param._id,
      name: param.name,
      location: param.location,
      stars: param.stars,
      description: param.description,
      image: param.image,
    };
  }

  mapTo(param: HotelModel): HotelEntity {
    return {
      _id: param.id,
      name: param.name,
      location: param.location,
      stars: param.stars,
      description: param.description,
      image: param.image,
    };
  }
}
