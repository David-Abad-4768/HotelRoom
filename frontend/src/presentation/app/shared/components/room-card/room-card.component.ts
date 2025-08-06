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
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LucideAngularModule, Bed } from 'lucide-angular';
import { RoomModel } from '../../../../../domain/models/room/room.model';
import { MoneyService } from '../../../../../services/money.service';

@Component({
  selector: 'app-room-card',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, TranslateModule],
  templateUrl: './room-card.component.html',
  styleUrls: ['./room-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoomCardComponent {
  @Input() room!: RoomModel;
  @Output() viewRoom = new EventEmitter<RoomModel>();

  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());

  readonly BedIcon = Bed;
  translate: TranslateService = inject(TranslateService);
  public moneyService = inject(MoneyService);

  private imageUrls: string[] = [
    'https://th.bing.com/th/id/OIP.nfepFd1KATgmLo93pip8yQHaFj?rs=1&pid=ImgDetMain',
    'https://www.cataloniahotels.com/es/blog/wp-content/uploads/2016/05/Habitaci%C3%B3n-suite-catalonia.jpg',
    'https://aquamarinamanta.com/wp-content/uploads/2019/06/doble.jpg',
    'https://4.bp.blogspot.com/_KZYjBtEY_rU/TImD7KcMSBI/AAAAAAAAFL4/QodHHLJ3nC0/s1600/dormitorios_de_hotel.jpg',
    'https://hotelier.com.py/wp-content/uploads/2019/02/ptywh-spectacular-king-6624-hor-clsc.jpg',
    'https://cdn.forbes.com.mx/2021/12/Hoteles-de-lujo-tres-1-1024x682.jpg',
    'https://i.pinimg.com/originals/ac/1f/8c/ac1f8c9212967f21e95927c64cff7418.jpg',
    'https://www.rogermendez.com/wp-content/uploads/2019/04/Vista-general-habitacion-standard-ORIG-MED.jpg',
    'https://i.pinimg.com/originals/cd/f7/1d/cdf71dbe36cc10078c39a671b45d18c9.jpg',
  ];

  public randomImage: string;

  constructor() {
    this.randomImage =
      this.imageUrls[Math.floor(Math.random() * this.imageUrls.length)];
  }

  get convertedPrice(): number {
    return this.room.price * this.moneyService.conversionRate();
  }

  openModal() {
    this.viewRoom.emit(this.room);
  }
}
