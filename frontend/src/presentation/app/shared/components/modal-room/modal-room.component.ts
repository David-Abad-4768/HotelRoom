import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  OnDestroy,
  Input,
  Output,
  EventEmitter,
  signal,
  inject,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../../../services/auth.service';
import { ReservationCreateUseCase } from '../../../../../domain/usecases/reservation/reservation-create.usecase';
import { GetUserProfileUseCase } from '../../../../../domain/usecases/user/get-user-profile.usecase';
import { UserModel } from '../../../../../domain/models/user/user.model';
import { NgxToastService } from 'ngx-toast-notifier';

@Component({
  selector: 'app-modal-room',
  standalone: true,
  imports: [CommonModule, TranslateModule, FormsModule],
  templateUrl: './modal-room.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalRoomComponent implements OnInit, OnDestroy {
  @Input() room: any = {};
  @Output() close = new EventEmitter<void>();

  currentImageIndex = signal<number>(0);

  startDate: string = '';
  endDate: string = '';
  totalPrice: number = 0;
  reservationName: string = '';
  reservationLastName: string = '';
  reservationEmail: string = '';
  reservationPhone: string = '';
  userId: string = '';

  minStartDate: string = new Date().toISOString().split('T')[0];

  get minEndDate(): string {
    return this.startDate ? this.startDate : this.minStartDate;
  }

  private authService = inject(AuthService);
  public isLoggedIn$ = this.authService.isLoggedIn$;

  private reservationCreateUseCase = inject(ReservationCreateUseCase);
  private getUserProfileUseCase = inject(GetUserProfileUseCase);
  private ngxToastService = inject(NgxToastService);
  private translate = inject(TranslateService);

  private cd = inject(ChangeDetectorRef);
  private subscription = new Subscription();

  get images() {
    return this.room?.images?.length > 0
      ? this.room.images
      : [
          'https://placehold.co/600x400?text=Room+1',
          'https://placehold.co/600x400?text=Room+2',
          'https://placehold.co/600x400?text=Room+3',
        ];
  }

  ngOnInit(): void {
    this.subscription.add(
      this.isLoggedIn$.subscribe(() => {
        this.cd.markForCheck();
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  nextImage() {
    this.currentImageIndex.set(
      (this.currentImageIndex() + 1) % this.images.length,
    );
  }

  prevImage() {
    this.currentImageIndex.set(
      (this.currentImageIndex() - 1 + this.images.length) % this.images.length,
    );
  }

  closeModal() {
    this.close.emit();
  }

  createReservation() {
    this.subscription.add(
      this.getUserProfileUseCase.execute().subscribe({
        next: (user: UserModel) => {
          const userId = user.id;
          console.log(user);
          const reservationData = {
            startdate: new Date(this.startDate),
            enddate: new Date(this.endDate),
            totalprice: 0,
            userid: userId,
            roomid: this.room?._id,
            namereservation: this.reservationName,
            lastnamereservation: this.reservationLastName,
            email: this.reservationEmail,
            phone: this.reservationPhone,
          };

          this.subscription.add(
            this.reservationCreateUseCase.execute(reservationData).subscribe({
              next: (reservation) => {
                console.log(
                  '✅ Reservation created successfully:',
                  reservation,
                );

                this.ngxToastService.onSuccess(
                  this.translate.instant('reservation.success'),
                  this.translate.instant('reservation.success_message'),
                );

                this.closeModal();
              },
              error: (err: any) => {
                console.error('❌ Error creating reservation:', err);

                this.ngxToastService.onDanger(
                  this.translate.instant('reservation.error'),
                  this.translate.instant('reservation.error_message'),
                );
              },
            }),
          );
        },
        error: (err: any) => {
          console.error('❌ Error fetching user profile:', err);

          this.ngxToastService.onDanger(
            this.translate.instant('profile.error'),
            this.translate.instant('profile.error_message'),
          );
        },
      }),
    );
  }
}
