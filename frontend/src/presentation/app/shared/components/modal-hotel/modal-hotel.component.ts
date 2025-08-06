import {
  ChangeDetectionStrategy,
  Component,
  Input,
  Output,
  EventEmitter,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-modal-hotel',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './modal-hotel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalHotelComponent {
  @Input() hotel: any = {}; // Información del hotel
  @Output() close = new EventEmitter<void>(); // Evento para cerrar el modal

  // Índice de imagen actual
  currentImageIndex = signal<number>(0);

  // Lista de imágenes con placeholder si no hay imágenes disponibles
  get images() {
    return this.hotel?.images?.length > 0
      ? this.hotel.images
      : [
          'https://placehold.co/600x400?text=Hotel+1',
          'https://placehold.co/600x400?text=Hotel+2',
          'https://placehold.co/600x400?text=Hotel+3',
        ];
  }

  // Avanza a la siguiente imagen
  nextImage() {
    this.currentImageIndex.set(
      (this.currentImageIndex() + 1) % this.images.length,
    );
  }

  // Retrocede a la imagen anterior
  prevImage() {
    this.currentImageIndex.set(
      (this.currentImageIndex() - 1 + this.images.length) % this.images.length,
    );
  }

  closeModal() {
    this.close.emit(); // Cerrar modal
  }
}
