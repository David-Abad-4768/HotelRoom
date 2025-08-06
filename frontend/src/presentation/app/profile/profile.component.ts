import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { GetUserProfileUseCase } from '../../../domain/usecases/user/get-user-profile.usecase';
import { UserModel } from '../../../domain/models/user/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [TranslateModule, CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileComponent implements OnInit {
  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());
  translate: TranslateService = inject(TranslateService);

  userProfile = signal<UserModel | null>(null);

  constructor(private getUserProfileUseCase: GetUserProfileUseCase) { }

  ngOnInit(): void {
    this.getUserProfileUseCase.execute().subscribe({
      next: (user) => {
        console.log('✅ Usuario obtenido:', user);
        this.userProfile.set(user);
      },
      error: (error) => {
        console.error('❌ Error al obtener usuario:', error);
      },
    });
  }

  updateProfile() {
    console.log('🔄 Actualizando perfil...');
  }

  deleteProfile() {
    console.log('❌ Eliminando perfil...');
  }
}
