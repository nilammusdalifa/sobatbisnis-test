import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-my-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './my-form.component.html',
  styleUrl: './my-form.component.scss',
})
export class MyFormComponent {
  form: FormGroup = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  });

  listNames: string[] = [];

  get nameCtrl() {
    return this.form.get('name') as FormControl<string>;
  }

  hasError(key: string) {
    const c = this.nameCtrl;
    return c.touched && c.invalid && !!c.errors?.[key];
  }

  clear() {
    this.form.reset({ name: '' });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.nameCtrl.value.trim();
    if (!value) {
      this.nameCtrl.setErrors({ required: true });
      this.nameCtrl.markAsTouched();
      return;
    }

    this.listNames.push(value);
    this.clear();
  }

  trackByIdx = (_: number, __: string) => _;
}
