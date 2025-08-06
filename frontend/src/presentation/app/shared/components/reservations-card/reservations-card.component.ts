import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ReservationModel } from '../../../../../domain/models/reservation/reservation.model';
import { ReservationDeleteUseCase } from '../../../../../domain/usecases/reservation/reservation-delete.usecase';
import { NgxToastService } from 'ngx-toast-notifier'; // Importa el servicio de notificaciones aquí

@Component({
  selector: 'app-reservation-card',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './reservations-card.component.html',
  styleUrls: ['./reservations-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReservationCardComponent {
  @Input() reservation!: ReservationModel;
  @Output() reservationDeleted = new EventEmitter<string>();
  translate: TranslateService = inject(TranslateService);

  private reservationDeleteUseCase = inject(ReservationDeleteUseCase);
  private ngxToastService = inject(NgxToastService);

  getRoomType(): string {
    return (this.reservation.roomid as any)?.type || 'N/A';
  }

  deleteReservation(): void {
    const confirmDelete = confirm(
      this.translate.instant('confirm_delete_reservation'),
    );
    if (!confirmDelete) return;

    this.reservationDeleteUseCase.execute(this.reservation.id).subscribe({
      next: () => {
        console.log(`✅ Reserva ${this.reservation.id} eliminada`);
        this.ngxToastService.onSuccess(
          this.translate.instant('success'),
          this.translate.instant('reservation_deleted_successfully'),
        );

        this.reservationDeleted.emit(this.reservation.id);
      },
      error: (err) => {
        console.error('❌ Error eliminando reserva:', err);
        this.ngxToastService.onDanger(
          this.translate.instant('error'),
          this.translate.instant('error_deleting_reservation'),
        );
      },
    });
  }

  updateReservation(): void {
    console.log(`🔄 Actualizar reserva: ${this.reservation.id}`);
    alert(this.translate.instant('update_reservation_functionality'));
  }
}
