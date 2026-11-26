import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

type AccountRole =
  | 'tenant'
  | 'home-owner'
  | 'shortlet-owner'
  | 'event-center'
  | 'estate-manager';

interface SignupResult {
  firstName: string;
  roleLabel: string;
  email: string;
}

const passwordMatchValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) return null;
  return password === confirmPassword ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, NgClass],
  templateUrl: './signup.html',
})
export class Signup {
  private readonly fb = inject(FormBuilder);

  readonly roles: { value: AccountRole; title: string; description: string; icon: string }[] = [
    { value: 'tenant', title: 'Tenant', description: "I'm looking for a place to rent", icon: 'key' },
    { value: 'home-owner', title: 'Property Owner', description: 'I own a property to rent out or sell', icon: 'home' },
    { value: 'shortlet-owner', title: 'Shortlet Owner', description: 'I host short-term and nightly stays', icon: 'calendar' },
    { value: 'event-center', title: 'Event Space Owner', description: 'I rent out venues and event spaces', icon: 'building' },
    { value: 'estate-manager', title: 'Property Manager', description: 'I manage properties on behalf of owners', icon: 'briefcase' },
  ];

  readonly signupForm = this.fb.nonNullable.group(
    {
      role: this.fb.nonNullable.control<AccountRole | ''>('', Validators.required),
      fullName: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.minLength(2),
      ]),
      phone: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.pattern(/^\+?[\d\s\-()]{7,}$/),
      ]),
      email: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.email,
      ]),
      password: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.minLength(8),
      ]),
      confirmPassword: this.fb.nonNullable.control('', Validators.required),
      terms: this.fb.nonNullable.control(false, Validators.requiredTrue),
    },
    { validators: passwordMatchValidator }
  );

  showPassword = false;
  showConfirmPassword = false;
  submitted = false;
  signupResult: SignupResult | null = null;

  get controls() {
    return this.signupForm.controls;
  }

  get roleLabel(): string {
    return this.roles.find((role) => role.value === this.controls.role.value)?.title ?? '';
  }

  isInvalid(controlName: keyof typeof this.signupForm.controls): boolean {
    const control = this.signupForm.controls[controlName];
    return control.invalid && (control.touched || this.submitted);
  }

  onSubmit(): void {
    this.submitted = true;
    this.signupForm.markAllAsTouched();

    if (this.signupForm.invalid) {
      document.querySelector<HTMLElement>('[data-first-error]')?.focus();
      return;
    }

    const { fullName, email, role } = this.signupForm.getRawValue();
    const firstName = fullName.trim().split(/\s+/)[0];

    // Demo only: connect this point to your registration API when the backend is ready.
    // Do not store passwords in localStorage or log them to the browser console.
    this.signupResult = {
      firstName,
      roleLabel: this.roles.find((item) => item.value === role)?.title ?? role,
      email,
    };
  }

  createAnotherAccount(): void {
    this.signupForm.reset({
      role: '',
      fullName: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    });
    this.showPassword = false;
    this.showConfirmPassword = false;
    this.submitted = false;
    this.signupResult = null;
  }
}
