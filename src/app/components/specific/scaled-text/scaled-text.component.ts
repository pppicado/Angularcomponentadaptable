import { Component, Input, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig } from '../../../models/grid-component.model';

@Component({
  selector: 'app-scaled-text',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div #container class="scaled-wrapper" [ngStyle]="config.customStyles || {}">
      <span #textElement class="scaled-text" [ngStyle]="getStyles()">{{ config.data }}</span>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .scaled-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      box-sizing: border-box;
      padding: 4px;
    }
    .scaled-text {
      font-weight: bold;
      white-space: pre-wrap;
      text-align: center;
    }
  `]
})
export class ScaledTextComponent implements AfterViewInit, OnDestroy {
  @Input() config!: GridComponentConfig;

  @ViewChild('container') container!: ElementRef;
  @ViewChild('textElement') textElement!: ElementRef;

  private resizeObserver!: ResizeObserver;
  fontSize: string = '16px'; // Default

  ngAfterViewInit() {
    this.adjustFontSize();

    this.resizeObserver = new ResizeObserver(() => {
      this.adjustFontSize();
    });

    if (this.container) {
      this.resizeObserver.observe(this.container.nativeElement);
    }
  }

  ngOnDestroy() {
    if (this.resizeObserver && this.container) {
      this.resizeObserver.unobserve(this.container.nativeElement);
    }
  }

  private adjustFontSize() {
    if (!this.container) return;

    // The logic is to make the font size proportional to the height of the grid cell
    const containerHeight = this.container.nativeElement.clientHeight;

    // As per requirements: "tamaño proporcional del texto conforme a la altura del componente"
    // Let's say 30% of the height is a good proportion
    let proportion = 0.3;
    // You can also read this proportion from the config if needed

    let calcFontSize = containerHeight * proportion;
    // Set a sensible minimum
    if (calcFontSize < 12) calcFontSize = 12;

    this.fontSize = `${Math.floor(calcFontSize)}px`;
  }

  getStyles(): Record<string, string> {
    const alignment = this.config.alignment || 'center';
    return {
      'font-size': this.fontSize,
      'text-align': alignment,
      'justify-content': alignment === 'left' ? 'flex-start' : alignment === 'right' ? 'flex-end' : 'center',
    };
  }
}
