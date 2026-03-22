import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridComponentConfig, ComponentEvent } from '../../../models/grid-component.model';

@Component({
  selector: 'app-text-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="input-wrapper" [ngStyle]="config.customStyles || {}">
      <input type="text"
             [(ngModel)]="value"
             (ngModelChange)="onModelChange($event)"
             (keypress)="onKeyPress($event)"
             [placeholder]="config.data || ''"
             [attr.minlength]="config.validations?.minLength"
             [attr.maxlength]="config.validations?.maxLength"
             [ngClass]="{'is-invalid': !isValid}">
      <div *ngIf="!isValid" class="error-msg">Formato inválido</div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .input-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 4px;
      box-sizing: border-box;
    }
    input {
      width: 100%;
      height: 100%;
      max-height: 40px;
      box-sizing: border-box;
      padding: 8px;
      font-size: 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      outline: none;
    }
    input:focus {
      border-color: #007bff;
      box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
    }
    input.is-invalid {
      border-color: #dc3545;
    }
    .error-msg {
      color: #dc3545;
      font-size: 0.75rem;
      margin-top: 4px;
    }
  `]
})
export class TextInputComponent implements OnInit {
  @Input() config!: GridComponentConfig;
  @Output() specificEvent = new EventEmitter<Partial<ComponentEvent>>();

  value: string = '';
  isValid: boolean = true;

  ngOnInit() {
    this.value = this.config.data || '';
  }

  onModelChange(newValue: string) {
    this.value = newValue;
    this.validate();
    this.specificEvent.emit({
      type: 'change',
      value: this.value,
      state: { valid: this.isValid }
    });
  }

  onKeyPress(event: KeyboardEvent) {
    const allowedChars = this.config.validations?.allowedChars;
    if (allowedChars) {
      const regex = new RegExp(allowedChars);
      if (!regex.test(event.key)) {
        event.preventDefault(); // Block character
      }
    }
  }

  private validate() {
    this.isValid = true;
    const v = this.config.validations;
    if (!v) return;

    if (v.required && !this.value) {
      this.isValid = false;
    }
    if (v.minLength && this.value.length < v.minLength) {
      this.isValid = false;
    }
    if (v.maxLength && this.value.length > v.maxLength) {
      this.isValid = false;
    }
    if (v.pattern) {
      const regex = new RegExp(v.pattern);
      if (!regex.test(this.value)) {
        this.isValid = false;
      }
    }
  }
}
