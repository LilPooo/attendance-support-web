import { Component, Input, signal, effect } from '@angular/core';
import { NgClass } from '@angular/common'; // ✅ import built-in directives

@Component({
  selector: 'app-custom-alert',
  standalone: true,
  imports: [NgClass], // ✅ add them here
  templateUrl: './custom-alert.component.html',
})
export class CustomAlertComponent {
  @Input() message = '';
  @Input() type: 'success' | 'error' | 'info' = 'info';
  @Input() duration = 3000;

  visible = signal(true);

  constructor() {
    effect(() => {
      if (this.visible()) {
        setTimeout(() => this.close(), this.duration);
      }
    });
  }

  close() {
    this.visible.set(false);
  }

  get alertClasses() {
    switch (this.type) {
      case 'success':
        return 'bg-green-100 text-green-800 border-green-400';
      case 'error':
        return 'bg-red-100 text-red-800 border-red-400';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-400';
    }
  }
}
