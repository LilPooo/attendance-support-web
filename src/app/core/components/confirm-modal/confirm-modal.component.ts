import { Component, EventEmitter, HostListener, Input, Output, signal } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [],
  templateUrl: './confirm-modal.component.html',
  styleUrl: './confirm-modal.component.css'
})
export class ConfirmModalComponent {
  // Inputs
  @Input() title = 'Confirm';
  @Input() message = 'Are you sure?';
  @Input() confirmText = 'Confirm';
  @Input() cancelText = 'Cancel';

  // Outputs
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  // ✅ Correct Angular signal import
  open = signal(true);

  // ✅ Remove `$event` param (not used)
  @HostListener('document:keydown.escape')
  onEsc() {
    this.close();
  }

  onConfirm() {
    this.confirm.emit();
    this.close();
  }

  onCancel() {
    this.cancel.emit();
    this.close();
  }

  close() {
    this.open.set(false);
  }

  stopPropagation(event: MouseEvent) {
    event.stopPropagation();
  }
}
