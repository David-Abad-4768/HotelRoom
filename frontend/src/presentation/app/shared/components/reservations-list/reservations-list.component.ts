import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  OnDestroy,
  inject,
  ChangeDetectorRef,
  signal,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { ReservationModel } from '../../../../../domain/models/reservation/reservation.model';
import { ReservationGetAllByUserUseCase } from '../../../../../domain/usecases/reservation/reservation-get-all-user.usecase';
import { GetUserProfileUseCase } from '../../../../../domain/usecases/user/get-user-profile.usecase';
import { ReservationCardComponent } from '../reservations-card/reservations-card.component';

@Component({
  selector: 'app-reservations-list',
  standalone: true,
  imports: [CommonModule, TranslateModule, ReservationCardComponent],
  templateUrl: './reservations-list.component.html',
  styleUrls: ['./reservations-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReservationsListComponent implements OnInit, OnDestroy {
  private darkmode = signal<boolean>(false);
  protected readonly darkmode$ = computed(() => this.darkmode());

  reservations: ReservationModel[] = [];
  loading: boolean = false;
  error: string | null = null;

  private subscription: Subscription = new Subscription();
  private reservationGetAllByUserUseCase = inject(
    ReservationGetAllByUserUseCase,
  );
  private getUserProfileUseCase = inject(GetUserProfileUseCase);
  private cdr = inject(ChangeDetectorRef);
  translate: TranslateService = inject(TranslateService);

  ngOnInit(): void {
    const storedDarkMode = localStorage.getItem('darkMode');
    if (storedDarkMode !== null) {
      this.darkmode.set(storedDarkMode === 'true');
    }
    this.loadReservations();
  }

  someMethodToToggleDarkMode() {
    this.darkmode.update((current) => !current);
    localStorage.setItem('darkmode', String(this.darkmode()));
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadReservations(): void {
    this.loading = true;
    this.error = null;

    // Primero obtenemos el perfil del usuario para extraer su id
    this.subscription.add(
      this.getUserProfileUseCase.execute().subscribe({
        next: (user) => {
          const userId = user.id;
          // Luego, obtenemos todas las reservaciones del usuario
          this.subscription.add(
            this.reservationGetAllByUserUseCase.execute(userId).subscribe({
              next: (reservations) => {
                this.reservations = reservations;
                this.loading = false;
                this.cdr.markForCheck();
              },
              error: (err) => {
                console.error('Error loading reservations:', err);
                this.error = this.translate.instant(
                  'error_loading_reservations',
                );
                this.loading = false;
                this.cdr.markForCheck();
              },
            }),
          );
        },
        error: (err) => {
          console.error('Error fetching user profile:', err);
          this.error = this.translate.instant('error_loading_reservations');
          this.loading = false;
          this.cdr.markForCheck();
        },
      }),
    );
  }

  onReservationDeleted(reservationId: string): void {
    this.reservations = this.reservations.filter(
      (res) => res.id !== reservationId,
    );
    this.cdr.markForCheck();
  }
}
