import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-additional-info-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './additional-info-form.component.html'
})
export class AdditionalInfoFormComponent {
  @Input() formGroup!: FormGroup;
}
