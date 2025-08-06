import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { ReservationRepository } from '../../repositories/reservation.repository';

@Injectable({
  providedIn: 'root',
})
export class ReservationDeleteUseCase implements UseCase<string, void> {
  constructor(private reservationRepository: ReservationRepository) { }

  execute(reservationId: string): Observable<void> {
    return this.reservationRepository.delete(reservationId);
  }
}
