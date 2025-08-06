import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HotelsListComponent } from '../../shared/components/hotels/hotels-list/hotels-list.component';

@Component({
  selector: 'app-home',
  imports: [HotelsListComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
