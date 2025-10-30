import { Component, EventEmitter, Output, signal } from '@angular/core';
import { ClickOutsideDirective } from '../../../../core/directives/click-outside.directive';

@Component({
  selector: 'app-header-bar',
  imports: [ClickOutsideDirective],
  templateUrl: './header-bar.component.html',
  styleUrl: './header-bar.component.css',
  standalone: true
})
export class HeaderBarComponent {
  activeMenu = signal<string | null>(null);

  toggleMenu(menu: string) {
    this.activeMenu.update(current => current === menu ? null : menu);
  }
  closeMenu() {
    this.activeMenu.set(null);
  }

  @Output() search = new EventEmitter<string>();

  onSearch(value: string) {
    this.search.emit(value);

    console.log("value after hit on search om header bar is: " + value);
  }
}
