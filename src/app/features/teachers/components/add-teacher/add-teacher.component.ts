import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TeacherService } from '../../services/teacher.service';
import { ContactInfoFormComponent } from '../contact-info-form/contact-info-form.component';
import { AccountInfoFormComponent } from '../account-info-form/account-info-form.component';
import { AdditionalInfoFormComponent } from '../additional-info-form/additional-info-form.component';
import { BasicInfoFormComponent } from '../basic-info-form/basic-info-form.component';

@Component({
  selector: 'app-add-teacher',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BasicInfoFormComponent,
    ContactInfoFormComponent,
    AccountInfoFormComponent,
    AdditionalInfoFormComponent
  ],
  templateUrl: './add-teacher.component.html',
  styleUrls: ['./add-teacher.component.css'] // <-- plural
})
export class AddTeacherComponent implements OnInit {
  private fb = inject(FormBuilder);
  private teacherService = inject(TeacherService);

  form!: FormGroup;

  ngOnInit() {
    this.form = this.fb.group({
      basicInfo: this.fb.group({
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        gender: ['Male', Validators.required],
        dob: ['', Validators.required],
        subject: ['', Validators.required],
        experience: [0, [Validators.required, Validators.min(0)]]
      }),
      contact: this.fb.group({
        phone: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        address: this.fb.group({
          street: [''],
          city: [''],
          district: [''],
          pincode: [''],
          state: ['']
        })
      }),
      account: this.fb.group({
        username: ['', Validators.required],
        password: ['', Validators.required]
      }),
      additional: this.fb.group({
        employmentType: ['Full-time', Validators.required],
        transport: ['Yes', Validators.required]
      })
    });
  }

  // ---------- Typed getters (BEST solution for template type checking) ----------
  get basicInfo(): FormGroup {
    return this.form.get('basicInfo') as FormGroup;
  }

  get contact(): FormGroup {
    return this.form.get('contact') as FormGroup;
  }

  get account(): FormGroup {
    return this.form.get('account') as FormGroup;
  }

  get additional(): FormGroup {
    return this.form.get('additional') as FormGroup;
  }
  // ---------------------------------------------------------------------------

  onSubmit() {
    if (this.form.valid) {
      this.teacherService.addTeacher(this.form.value);
      console.log('✅ Teacher Added:', this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }

  onReset() {
    this.form.reset();
  }

  onCancel() {
    console.log('❌ Cancelled');
  }
}
