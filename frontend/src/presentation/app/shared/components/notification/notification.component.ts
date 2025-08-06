import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css'],
})
export class NotificationComponent {
  @Input() message: string = '';
  @Input() type: 'success' | 'error' | 'warning' = 'success';
  @Input() actionText?: string;
  @Input() actionRoute?: string;
  @Output() close = new EventEmitter<void>();

  constructor(private router: Router) { }

  navigate() {
    if (this.actionRoute) {
      this.router.navigate([this.actionRoute]);
    }
  }
}
