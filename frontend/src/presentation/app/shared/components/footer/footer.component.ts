import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  LucideAngularModule,
  Globe,
  DollarSign,
  Instagram,
  Facebook,
  Hotel,
  X,
  FileCog,
} from 'lucide-angular';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MoneyService } from '../../../../../services/money.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LucideAngularModule, TranslateModule],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());
  readonly GlobeIcon = Globe;
  readonly DollarIcon = DollarSign;
  readonly InstagramIcon = Instagram;
  readonly FacebookIcon = Facebook;
  readonly CloseIcon = X;
  readonly FileIcon = FileCog;
  readonly Hotel = Hotel;
  translate: TranslateService = inject(TranslateService);

  public moneyService = inject(MoneyService);
}
