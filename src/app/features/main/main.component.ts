import { Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderBarComponent } from "./components/header-bar/header-bar.component";
import { CustomAlertComponent } from "../../core/components/custom-alert/custom-alert.component";

@Component({
  selector: 'app-main',
  imports: [RouterOutlet, HeaderBarComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {
  isLeftSidebarCollapsed = input.required<boolean>()
}
