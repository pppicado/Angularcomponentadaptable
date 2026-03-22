import { Component, Input, ViewChild, ElementRef, AfterViewInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig } from '../../../models/grid-component.model';

@Component({
  selector: 'app-fit-text',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div #container class="fit-wrapper" [ngStyle]="config.customStyles || {}">
      <span #textElement class="fit-text">{{ config.data }}</span>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .fit-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden; /* Important for resize logic */
      box-sizing: border-box;
      padding: 4px; /* Padding to ensure text doesn't touch the edge */
    }
    .fit-text {
      white-space: nowrap; /* Adjust if multi-line is needed */
      transform-origin: center center;
      transition: font-size 0.2s ease;
      font-weight: bold;
    }
  `]
})
export class FitTextComponent implements AfterViewInit {
  @Input() config!: GridComponentConfig;

  @ViewChild('container') container!: ElementRef;
  @ViewChild('textElement') textElement!: ElementRef;

  private resizeObserver!: ResizeObserver;

  ngAfterViewInit() {
    this.adjustFontSize();

    this.resizeObserver = new ResizeObserver(() => {
      this.adjustFontSize();
    });
    this.resizeObserver.observe(this.container.nativeElement);
  }

  ngOnDestroy() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
  }

  @HostListener('window:resize')
  onResize() {
    this.adjustFontSize();
  }

  private adjustFontSize() {
    if (!this.container || !this.textElement) return;

    const containerEl = this.container.nativeElement;
    const textEl = this.textElement.nativeElement;

    // Reset font size to measure raw width
    textEl.style.fontSize = '10px'; // Base size

    // Allow browser a tick to re-layout
    setTimeout(() => {
      const containerWidth = containerEl.clientWidth - 8; // Adjusting for padding
      const containerHeight = containerEl.clientHeight - 8;
      const textWidth = textEl.scrollWidth;
      const textHeight = textEl.scrollHeight;

      if (textWidth === 0 || textHeight === 0) return;

      // Calculate ratios
      const widthRatio = containerWidth / textWidth;
      const heightRatio = containerHeight / textHeight;

      const ratio = Math.min(widthRatio, heightRatio);

      const finalFontSize = 10 * ratio; // 10px is base

      // We can apply a max-font-size here if needed
      textEl.style.fontSize = `${Math.floor(finalFontSize)}px`;
    });
  }
}
