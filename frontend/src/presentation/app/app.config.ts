import {
  ApplicationConfig,
  importProvidersFrom,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import {
  HttpClient,
  provideHttpClient,
  withFetch,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgxToastNotifierModule } from 'ngx-toast-notifier';

import { UserRepository } from '../../domain/repositories/user.repository';
import { UserImplementationRepository } from '../../data/repositories/user/user-implementation.repository';
import { HotelRepository } from '../../domain/repositories/hotel.repository';
import { HotelImplementationRepository } from '../../data/repositories/hotel/hotel-implementation.repository';
import { RoomRepository } from '../../domain/repositories/room.repository';
import { RoomImplementationRepository } from '../../data/repositories/room/room-implementation.repository';
import { ReservationRepository } from '../../domain/repositories/reservation.repository';
import { ReservationImplementationRepository } from '../../data/repositories/reservation/reservation-implementation.repository';

export const createTranslateLoader = (http: HttpClient) => {
  return new TranslateHttpLoader(http, '/i18n/', '.json');
};

export const appConfig: ApplicationConfig = {
  providers: [
    // Tus providers habituales
    { provide: UserRepository, useClass: UserImplementationRepository },
    { provide: HotelRepository, useClass: HotelImplementationRepository },
    { provide: RoomRepository, useClass: RoomImplementationRepository },
    {
      provide: ReservationRepository,
      useClass: ReservationImplementationRepository,
    },
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withInterceptorsFromDi(), withFetch()),

    importProvidersFrom(
      BrowserAnimationsModule,

      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: createTranslateLoader,
          deps: [HttpClient],
        },
        defaultLanguage: 'es',
      }),

      NgxToastNotifierModule.forRoot({
        timeOut: 2000,
      }),
    ),
  ],
};
