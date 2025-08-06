import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../base/use-case';
import { ReservationRepository } from '../../repositories/reservation.repository';
import { ReservationModel } from '../../models/reservation/reservation.model';

@Injectable({
  providedIn: 'root',
})
export class ReservationCreateUseCase
  implements
    UseCase<
      {
        startdate: Date;
        enddate: Date;
        totalprice: number;
        namereservation: string;
        lastnamereservation: string;
        email: string;
        phone: string;
        userid: string;
        roomid: string;
      },
      ReservationModel
    >
{
  constructor(private reservationRepository: ReservationRepository) {}

  execute(params: {
    startdate: Date;
    enddate: Date;
    totalprice: number;
    namereservation: string;
    lastnamereservation: string;
    email: string;
    phone: string;
    userid: string;
    roomid: string;
  }): Observable<ReservationModel> {
    const reservation: ReservationModel = {
      id: '',
      ...params,
    };

    return this.reservationRepository.create(reservation);
  }
}
