import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {
  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());
  translate: TranslateService = inject(TranslateService);

  private router = inject(Router);

  goHome(): void {
    this.router.navigate(['/']);
  }
}
