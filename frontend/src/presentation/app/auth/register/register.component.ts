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
import { UserRegisterUseCase } from '../../../../domain/usecases/user/user-register.usecase';
import { UserModel } from '../../../../domain/models/user/user.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { NgxToastService } from 'ngx-toast-notifier';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    InputComponent,
    ButtonComponent,
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());

  translate: TranslateService = inject(TranslateService);
  private userRegisterUseCase = inject(UserRegisterUseCase);
  private router = inject(Router);
  private ngxToastService = inject(NgxToastService);

  registerForm: FormGroup;
  loading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      fullname: ['', Validators.required],
      phonenumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: ['', Validators.required],
      username: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onRegister(): void {
    console.log('si entro');
    if (this.registerForm.invalid) {
      const invalidMsg = this.translate.instant('register.invalid_form');
      this.errorMessage.set(invalidMsg);
      this.ngxToastService.onWarning(
        this.translate.instant('register.invalid_form'),
        invalidMsg,
      );
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    const userData = this.registerForm.value;

    this.userRegisterUseCase
      .execute(userData)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (user: UserModel) => {
          console.log('✅ Register successful:', user);
          const successTitle = this.translate.instant('register.success');
          const successMsg = this.translate.instant('register.success_message');
          this.ngxToastService.onSuccess(successTitle, successMsg);
          this.router.navigate(['/auth/login']);
        },
        error: (error) => {
          console.error('❌ Register failed:', error);
          const failedMsg = this.translate.instant('register.failed');
          this.errorMessage.set(failedMsg);
          this.ngxToastService.onDanger(
            this.translate.instant('register.failed'),
            failedMsg,
          );
        },
      });
  }
}
