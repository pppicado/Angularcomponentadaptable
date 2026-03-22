import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig } from '../../../models/grid-component.model';

@Component({
  selector: 'app-label',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="label-wrapper" [ngStyle]="getStyles()">
      {{ config.data }}
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .label-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center; /* Vertical alignment centered */
    }
  `]
})
export class LabelComponent {
  @Input() config!: GridComponentConfig;

  getStyles(): Record<string, string> {
    const alignment = this.config.alignment || 'left';

    // Default "resaltado" style
    const defaultStyles = {
      'justify-content': alignment === 'center' ? 'center' : alignment === 'right' ? 'flex-end' : 'flex-start',
      'text-align': alignment,
      'font-size': '1rem',
      'font-weight': '600',
      'color': '#0056b3',
      'background-color': 'rgba(0, 86, 179, 0.1)',
      'padding': '0 8px',
      'border-radius': '4px',
      'border-left': '4px solid #0056b3'
    };

    return { ...defaultStyles, ...(this.config.customStyles || {}) };
  }
}
