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
import { HotelModel } from '../../../../../../domain/models/hotel/hotel.model';
import { HotelsResponse } from '../../../../../../domain/models/hotel/hotels-response.model';
import { HotelGetAllUseCase } from '../../../../../../domain/usecases/hotel/hotel-get-all.usecase';
import { HotelCardComponent } from '../hotel-card/hotel-card.component';
import { ModalHotelComponent } from '../../modal-hotel/modal-hotel.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-hotels-list',
  standalone: true,
  imports: [
    CommonModule,
    HotelCardComponent,
    ModalHotelComponent,
    TranslateModule,
    FormsModule,
  ],
  templateUrl: './hotels-list.component.html',
  styleUrls: ['./hotels-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HotelsListComponent implements OnInit, OnDestroy {
  translate: TranslateService = inject(TranslateService);
  private darkmode = signal<boolean>(false);
  protected readonly darkmode$ = computed(() => this.darkmode());

  hotels: HotelModel[] = [];
  pagination: HotelsResponse['pagination'] | null = null;
  error: string | null = null;
  loading: boolean = false;

  // Paginación
  currentPage: number = 1;
  limit: number = 8;

  // Variables para múltiples filtros
  searchName: string = '';
  searchLocation: string = '';
  searchStars: string = '';

  // Para manejar el hotel seleccionado (modal)
  selectedHotel: HotelModel | null = null;

  private hotelGetAllUseCase = inject(HotelGetAllUseCase);
  private cdr = inject(ChangeDetectorRef);
  private subscription: Subscription = new Subscription();

  ngOnInit(): void {
    this.loadHotels();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  /**
   * Método privado para construir el objeto de filtros basado en los valores ingresados.
   */
  private getFilters(): any {
    const filters: any = {};
    if (this.searchName.trim()) {
      filters.name = this.searchName.trim();
    }
    if (this.searchLocation.trim()) {
      filters.location = this.searchLocation.trim();
    }
    if (this.searchStars.trim()) {
      filters.stars = this.searchStars.trim();
    }
    return filters;
  }

  /**
   * Carga los hoteles en función de los filtros y paginación.
   */
  loadHotels(): void {
    this.loading = true;
    this.error = null;

    const filters = this.getFilters();

    this.subscription.add(
      this.hotelGetAllUseCase
        .execute({
          filters,
          page: this.currentPage,
          limit: this.limit,
        })
        .pipe(
          finalize(() => {
            this.loading = false;
            this.cdr.markForCheck();
          }),
        )
        .subscribe({
          next: (response: HotelsResponse) => {
            this.hotels = response.hotels || [];
            this.pagination = response.pagination || null;
          },
          error: (error) => {
            console.error('Error al cargar hoteles:', error);
            this.error = 'Error al cargar hoteles';
            this.hotels = [];
          },
        }),
    );
  }

  /**
   * Navega a la página indicada y recarga los hoteles.
   */
  goToPage(page: number): void {
    if (this.pagination && page >= 1 && page <= this.pagination.totalPages) {
      this.currentPage = page;
      this.loadHotels();
    }
  }

  /**
   * Inicia una nueva búsqueda, reiniciando la paginación.
   */
  onSearch(): void {
    this.currentPage = 1;
    this.loadHotels();
  }

  /**
   * Abre el modal de un hotel.
   */
  openHotelModal(hotel: HotelModel): void {
    this.selectedHotel = hotel;
  }

  /**
   * Cierra el modal del hotel.
   */
  closeHotelModal(): void {
    this.selectedHotel = null;
  }

  clearFilters(): void {
    this.searchName = '';
    this.searchLocation = '';
    this.searchStars = '';
    this.currentPage = 1;
    this.loadHotels();
  }
}
