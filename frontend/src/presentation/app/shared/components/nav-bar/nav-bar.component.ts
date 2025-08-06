import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  LucideAngularModule,
  Hotel,
  Moon,
  Sun,
  Search,
  Languages,
  User,
  DollarSign,
} from 'lucide-angular';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NgIf, NgFor, AsyncPipe } from '@angular/common';
import { MoneyService } from '../../../../../services/money.service';
import { AuthService } from '../../../../../services/auth.service';
// Importa el servicio de notificaciones
import { NgxToastService } from 'ngx-toast-notifier';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [TranslateModule, LucideAngularModule, NgIf, NgFor, AsyncPipe],
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavBarComponent {
  [key: string]: any;

  readonly Hotel = Hotel;
  readonly Moon = Moon;
  readonly Sun = Sun;
  readonly Search = Search;
  readonly Languages = Languages;
  readonly User = User;
  readonly DollarSign = DollarSign;

  private authService = inject(AuthService);
  private ngxToastService = inject(NgxToastService);
  public isLoggedIn$ = this.authService.isLoggedIn$;

  // Menú de usuario
  public isUserMenuOpen = signal<boolean>(false);
  public userMenuClicked = false;

  // Modo oscuro
  public darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());

  // Menú de idiomas
  public isMenuOpen = signal<boolean>(false);
  public menuClicked = false;
  translate: TranslateService = inject(TranslateService);

  // Menú de monedas
  public moneyService = inject(MoneyService);
  public isCurrencyMenuOpen = signal<boolean>(false);
  public currencyMenuClicked = false;
  currencyOptions = ['MXN', 'BOB', 'USD', 'EUR'];

  constructor() {
    if (this.darkMode()) {
      document.documentElement.classList.add('dark');
    }
    if (!this.translate.currentLang) {
      this.translate.use('en');
    }
  }

  private toggleMenuGeneric(
    menuSignal: { update: (fn: (v: boolean) => boolean) => void },
    flagName: 'userMenuClicked' | 'menuClicked' | 'currencyMenuClicked',
  ): void {
    menuSignal.update((open) => !open);
    this[flagName] = true;
  }

  private closeMenuIfNotClickedGeneric(
    menuSignal: { set: (v: boolean) => void },
    flagName: 'userMenuClicked' | 'menuClicked' | 'currencyMenuClicked',
  ): void {
    setTimeout(() => {
      if (!this[flagName]) {
        menuSignal.set(false);
      }
      this[flagName] = false;
    }, 200);
  }

  toggleUserMenu(): void {
    this.toggleMenuGeneric(this.isUserMenuOpen, 'userMenuClicked');
  }

  closeUserMenuIfNotClicked(): void {
    this.closeMenuIfNotClickedGeneric(this.isUserMenuOpen, 'userMenuClicked');
  }

  logout(): void {
    this.authService.logout();
    const title = this.translate.instant('logout');
    const message = title;
    this.ngxToastService.onInfo(title, message);
  }

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  toggleMenu(): void {
    this.toggleMenuGeneric(this.isMenuOpen, 'menuClicked');
  }

  closeMenuIfNotClicked(): void {
    this.closeMenuIfNotClickedGeneric(this.isMenuOpen, 'menuClicked');
  }

  translateText(lang: string): void {
    this.translate.use(lang);
    const title = this.translate.instant('language.changed');
    const message = this.translate.instant('language.changed_to', {
      lang: lang === 'en' ? 'English' : 'Español',
    });
    this.ngxToastService.onInfo(title, message);
    this.isMenuOpen.set(false);
  }

  setDarkMode(): void {
    const newDarkMode = !this.darkMode();
    this.darkMode.set(newDarkMode);
    document.documentElement.classList.toggle('dark', newDarkMode);
    document.documentElement.classList.add('theme-transition');
    const title = this.translate.instant('mode.changed');
    const message = newDarkMode
      ? this.translate.instant('mode.dark')
      : this.translate.instant('mode.light');
    this.ngxToastService.onInfo(title, message);
  }

  toggleCurrencyMenu(): void {
    this.toggleMenuGeneric(this.isCurrencyMenuOpen, 'currencyMenuClicked');
  }

  closeCurrencyMenuIfNotClicked(): void {
    this.closeMenuIfNotClickedGeneric(
      this.isCurrencyMenuOpen,
      'currencyMenuClicked',
    );
  }

  selectCurrency(currency: string): void {
    this.moneyService.setCurrency(currency);
    this.isCurrencyMenuOpen.set(false);
    const title = this.translate.instant('currency.changed');
    const message = this.translate.instant('currency.changed_to', { currency });
    this.ngxToastService.onInfo(title, message);
  }
}
