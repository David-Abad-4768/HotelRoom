import { Mapper } from '../../../../base/mapper';
import { UserModel } from '../../../../domain/models/user/user.model';
import { UserEntity } from '../entities/user-entity';

export class UserRepositoryMapper extends Mapper<UserEntity, UserModel> {
  mapFrom(entity: UserEntity): UserModel {
    if (!entity || !entity._id) {
      throw new Error('Datos del usuario inválidos en mapFrom');
    }

    return {
      id: entity._id,
      fullname: entity.fullname || '',
      phonenumber: entity.phonenumber || '',
      email: entity.email || '',
      age: entity.age || 0,
      password: entity.password || '',
      username: entity.username || '',
      role: entity.role || 'user',
    };
  }

  mapTo(model: UserModel): UserEntity {
    return {
      _id: model.id,
      fullname: model.fullname,
      phonenumber: model.phonenumber,
      email: model.email,
      age: model.age,
      password: model.password,
      username: model.username,
      role: model.role,
    };
  }
}
