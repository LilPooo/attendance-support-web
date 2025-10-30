import { Component, EventEmitter, Input, Output, signal } from '@angular/core';

@Component({
  selector: 'app-shared-table',
  standalone: true,
  templateUrl: './shared-table.component.html',
  styleUrl: './shared-table.component.css',
})
export class SharedTableComponent {
  // Columns configuration
  @Input() columns: { key: string; label: string; class?: string }[] = [];

  // Table data
  @Input() data: any[] = [];

  // Actions to display: e.g. ['edit', 'delete', 'view']
  @Input() actions: ('edit' | 'delete' | 'view')[] = [];

  // Table loading state (optional)
  @Input() loading = signal(false);

  // Emitters for action events
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();
  @Output() view = new EventEmitter<any>();
}
