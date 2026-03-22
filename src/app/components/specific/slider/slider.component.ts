import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridComponentConfig, ComponentEvent } from '../../../models/grid-component.model';

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="slider-wrapper" [ngStyle]="config.customStyles || {}">
      <input type="range"
             class="custom-slider"
             [min]="config.min || 0"
             [max]="config.max || 100"
             [(ngModel)]="value"
             (ngModelChange)="onModelChange($event)">
      <span class="slider-value" *ngIf="config.alignment !== 'left' && config.alignment !== 'right'">{{ value }}</span>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .slider-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 8px;
      box-sizing: border-box;
      position: relative;
    }
    .custom-slider {
      -webkit-appearance: none;
      width: 100%;
      height: 10px;
      border-radius: 5px;
      background: #ddd;
      outline: none;
      opacity: 0.7;
      transition: opacity .2s;
    }
    .custom-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #007bff;
      cursor: pointer;
      box-shadow: 0 0 4px rgba(0,0,0,0.4);
    }
    .custom-slider::-moz-range-thumb {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #007bff;
      cursor: pointer;
      box-shadow: 0 0 4px rgba(0,0,0,0.4);
    }
    .slider-value {
      margin-top: 8px;
      font-weight: bold;
      color: #333;
      font-size: 0.85rem;
    }
  `]
})
export class SliderComponent implements OnInit {
  @Input() config!: GridComponentConfig;
  @Output() specificEvent = new EventEmitter<Partial<ComponentEvent>>();

  value: number = 0;

  ngOnInit() {
    this.value = typeof this.config.data === 'number' ? this.config.data : (this.config.min || 0);
  }

  onModelChange(newValue: number) {
    this.value = newValue;
    this.specificEvent.emit({
      type: 'change',
      value: this.value
    });
  }
}
