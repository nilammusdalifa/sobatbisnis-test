import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-my-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './my-form.component.html',
  styleUrl: './my-form.component.scss'
})
export class MyFormComponent {
  form: FormGroup = new FormGroup({ name: new FormControl('', Validators.required) });
  listNames: string[] = [];

  hasError(form: AbstractControl | null, key: string) {
    return !!form && form.touched && form.invalid && form.errors?.[key];
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched
    }

    this.listNames.push(this.form.get('name')?.value)
  }
}
