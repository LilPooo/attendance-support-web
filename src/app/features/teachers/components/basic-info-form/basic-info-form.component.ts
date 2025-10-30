import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-basic-info-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './basic-info-form.component.html',
  styleUrl: './basic-info-form.component.css'
})
export class BasicInfoFormComponent {
  @Input() formGroup!: FormGroup;

}
