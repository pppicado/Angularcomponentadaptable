import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig } from '../../../models/grid-component.model';

@Component({
  selector: 'app-title',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="title-wrapper" [ngStyle]="getStyles()">
      {{ config.data }}
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .title-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center; /* Vertical alignment centered */
    }
  `]
})
export class TitleComponent {
  @Input() config!: GridComponentConfig;

  getStyles(): Record<string, string> {
    const alignment = this.config.alignment || 'center';

    // Default "vistoso" style
    const defaultStyles = {
      'justify-content': alignment === 'left' ? 'flex-start' : alignment === 'right' ? 'flex-end' : 'center',
      'text-align': alignment,
      'font-size': '1.5rem',
      'font-weight': 'bold',
      'color': '#333',
      'text-shadow': '1px 1px 2px rgba(0,0,0,0.1)'
    };

    return { ...defaultStyles, ...(this.config.customStyles || {}) };
  }
}
