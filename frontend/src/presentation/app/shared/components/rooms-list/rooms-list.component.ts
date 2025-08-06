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
import { ActivatedRoute } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RoomGetAllUseCase } from '../../../../../domain/usecases/room/room-get-all.usecase';
import { RoomModel } from '../../../../../domain/models/room/room.model';
import { RoomsResponse } from '../../../../../domain/models/room/rooms-response.model';
import { RoomCardComponent } from '../room-card/room-card.component';
import { ModalRoomComponent } from '../modal-room/modal-room.component';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-rooms-list',
  standalone: true,
  imports: [
    CommonModule,
    RoomCardComponent,
    ModalRoomComponent,
    TranslateModule,
    FormsModule,
  ],
  templateUrl: './rooms-list.component.html',
  styleUrls: ['./rooms-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoomsListComponent implements OnInit, OnDestroy {
  translate: TranslateService = inject(TranslateService);
  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());

  rooms: RoomModel[] = [];
  pagination: RoomsResponse['pagination'] | null = null;
  error: string | null = null;
  loading: boolean = false;
  hotelId: string = '';

  // Paginación
  currentPage: number = 1;
  limit: number = 8;

  // Variables para múltiples filtros
  searchType: string = '';
  searchCapacity: string = '';
  searchPrice: string = '';
  searchQuantity: string = '';

  selectedRoom: RoomModel | null = null;

  private roomGetAllUseCase = inject(RoomGetAllUseCase);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private subscription: Subscription = new Subscription();

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.hotelId = params['hotelId'];
      this.loadRooms();
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private getFilters(): any {
    const filters: any = {};
    if (this.searchType.trim()) {
      filters.type = this.searchType.trim();
    }
    if (this.searchCapacity.trim()) {
      filters.capacity = this.searchCapacity.trim();
    }
    if (this.searchPrice.trim()) {
      filters.price = this.searchPrice.trim();
    }
    if (this.searchQuantity.trim()) {
      filters.quantity = this.searchQuantity.trim();
    }
    return filters;
  }

  loadRooms(): void {
    this.loading = true;
    this.error = null;
    const filters = this.getFilters();

    this.subscription.add(
      this.roomGetAllUseCase
        .execute({
          hotelId: this.hotelId,
          filters: filters,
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
          next: (response: RoomsResponse) => {
            this.rooms = response.rooms || [];
            this.pagination = response.pagination || null;
          },
          error: (error) => {
            console.error('Error al cargar las habitaciones:', error);
            this.error = 'Error al cargar las habitaciones';
            this.rooms = [];
          },
        }),
    );
  }

  goToPage(page: number): void {
    if (this.pagination && page >= 1 && page <= this.pagination.totalPages) {
      this.currentPage = page;
      this.loadRooms();
    }
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadRooms();
  }

  openRoomModal(room: RoomModel): void {
    this.selectedRoom = room;
  }

  closeRoomModal(): void {
    this.selectedRoom = null;
  }

  clearFilters(): void {
    this.searchType = '';
    this.searchPrice = '';
    this.searchCapacity = '';
    this.searchQuantity = '';
    this.currentPage = 1;
    this.loadRooms();
  }
}
