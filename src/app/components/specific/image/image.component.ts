import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig, ComponentEvent } from '../../../models/grid-component.model';

@Component({
  selector: 'app-image',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="image-wrapper"
         (mouseenter)="onHover(true)"
         (mouseleave)="onHover(false)"
         (mousedown)="onPress(true)"
         (mouseup)="onPress(false)"
         (click)="onClick()">
      <img [src]="currentImage" alt="Component Image" [ngStyle]="getStyles()">
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .image-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      cursor: pointer;
    }
    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain; /* Mantain aspect ratio */
      transition: all 0.2s ease-in-out;
    }
  `]
})
export class ImageComponent implements OnInit {
  @Input() config!: GridComponentConfig;
  @Output() specificEvent = new EventEmitter<Partial<ComponentEvent>>();

  currentImage: string = '';
  isHovered = false;
  isPressed = false;
  isSelected = false;

  get images() {
    return this.config.images || [];
  }

  ngOnInit() {
    if (this.images.length > 0) {
      this.currentImage = this.images[0];
    }
  }

  updateImage() {
    if (this.images.length === 0) return;

    if (this.images.length === 4) { // Toggle Mode
      if (this.isPressed) {
        this.currentImage = this.images[2];
      } else if (this.isSelected) {
        this.currentImage = this.images[3];
      } else if (this.isHovered) {
        this.currentImage = this.images[1];
      } else {
        this.currentImage = this.images[0];
      }
    } else if (this.images.length >= 2) { // Button Mode
      if (this.isPressed && this.images.length >= 3) {
        this.currentImage = this.images[2];
      } else if (this.isHovered) {
        this.currentImage = this.images[1];
      } else {
        this.currentImage = this.images[0];
      }
    } else { // Static Mode
      this.currentImage = this.images[0];
    }
  }

  onHover(hovered: boolean) {
    this.isHovered = hovered;
    if (!hovered) this.isPressed = false;
    this.updateImage();
  }

  onPress(pressed: boolean) {
    this.isPressed = pressed;
    this.updateImage();
  }

  onClick() {
    if (this.images.length === 4) {
      this.isSelected = !this.isSelected;
      this.updateImage();
      // Emit state change if it's a toggle
      this.specificEvent.emit({
        type: 'toggle',
        state: this.isSelected
      });
    }
  }

  getStyles(): Record<string, string> {
    return { ...(this.config.customStyles || {}) };
  }
}
