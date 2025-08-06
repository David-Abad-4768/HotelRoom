import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { ReservationRepository } from '../../repositories/reservation.repository';
import { ReservationModel } from '../../models/reservation/reservation.model';

@Injectable({
  providedIn: 'root',
})
export class ReservationGetUseCase
  implements UseCase<string, ReservationModel>
{
  constructor(private reservationRepository: ReservationRepository) {}

  execute(reservationId: string): Observable<ReservationModel> {
    return this.reservationRepository.get(reservationId);
  }
}
