export interface ReservationEntity {
  _id: string;
  startdate: Date;
  enddate: Date;
  totalprice: number;
  namereservation: string;
  lastnamereservation: string;
  email: string;
  phone: string;
  userid: string;
  roomid: string;
}
