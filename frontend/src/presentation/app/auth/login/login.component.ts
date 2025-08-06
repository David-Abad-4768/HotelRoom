import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { InputComponent } from '../../shared/components/input/input.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { UserLoginUseCase } from '../../../../domain/usecases/user/user-login.usecase';
import { AuthService } from '../../../../services/auth.service';
import { NgxToastService } from 'ngx-toast-notifier';
import { finalize, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    InputComponent,
    ButtonComponent,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());

  translate: TranslateService = inject(TranslateService);
  private userLoginUseCase = inject(UserLoginUseCase);
  private router = inject(Router);
  private authService = inject(AuthService);

  constructor(
    private fb: FormBuilder,
    private ngxToastService: NgxToastService,
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(4)]],
    });
  }

  loginForm: FormGroup;
  loading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      const invalidMsg = this.translate.instant('login.invalid_form');
      this.errorMessage.set(invalidMsg);
      this.ngxToastService.onWarning(
        this.translate.instant('invalid_form'),
        invalidMsg,
      );
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    const { username, password } = this.loginForm.value;

    this.userLoginUseCase
      .execute({ username, password })
      .pipe(
        switchMap((response: { message: string }) => {
          const successTitle = this.translate.instant('login');
          this.ngxToastService.onSuccess(successTitle, response.message);
          return this.authService.checkAuthOnServer();
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: () => this.router.navigate(['/']),
        error: (_error) => {
          const errorMsg = this.translate.instant('login_failed');
          this.errorMessage.set(errorMsg);
          this.ngxToastService.onDanger(
            this.translate.instant('login_failed'),
            errorMsg,
          );
        },
      });
  }
}
