import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig } from '../../../models/grid-component.model';

@Component({
  selector: 'app-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="progress-container">
      <div class="progress-bar" [ngStyle]="getStyles()"></div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .progress-container {
      width: 100%;
      height: 100%;
      background-color: #e0e0e0;
      border-radius: 8px;
      overflow: hidden;
      position: relative;
      box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    .progress-bar {
      height: 100%;
      background: linear-gradient(90deg, #4caf50, #81c784);
      transition: width 0.4s ease;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 10px;
      color: white;
      font-weight: bold;
    }
  `]
})
export class BarComponent {
  @Input() config!: GridComponentConfig;

  get percentage(): number {
    const value = typeof this.config.data === 'number' ? this.config.data : 0;
    const min = this.config.min ?? 0;
    const max = this.config.max ?? 100;
    const bounded = Math.max(min, Math.min(max, value));
    return ((bounded - min) / (max - min)) * 100;
  }

  getStyles(): Record<string, string> {
    const styles = {
      'width': `${this.percentage}%`,
      ...this.config.customStyles
    };
    return styles;
  }
}