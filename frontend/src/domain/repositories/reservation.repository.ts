import { BaseRepository } from './base.repository';
import { ReservationModel } from '../models/reservation/reservation.model';
import { Observable } from 'rxjs';

export abstract class ReservationRepository extends BaseRepository<ReservationModel> {
  abstract getAllByUser(userId: string): Observable<ReservationModel[]>;
}
