import {
  ChangeDetectionStrategy,
  Component,
  Input,
  Output,
  EventEmitter,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HotelModel } from '../../../../../../domain/models/hotel/hotel.model';
import { LucideAngularModule, Star, Locate } from 'lucide-angular';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-hotel-card',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, TranslateModule],
  templateUrl: './hotel-card.component.html',
  styleUrls: ['./hotel-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HotelCardComponent {
  @Input() hotel!: HotelModel;
  @Output() viewHotel = new EventEmitter<HotelModel>(); // Evento para abrir el modal

  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());

  readonly StarIcon = Star;
  readonly LocationIcon = Locate;

  translate: TranslateService = inject(TranslateService);
  private router = inject(Router);

  goToRooms(): void {
    this.router.navigate(['/rooms', this.hotel.id]);
  }

  openModal() {
    console.log('Se presionó el botón "View" para:', this.hotel.name);
    this.viewHotel.emit(this.hotel); // Emitimos el evento con la información del hotel
  }
}
