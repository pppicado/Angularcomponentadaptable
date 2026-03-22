import { Component, Input, OnInit, AfterViewInit, ElementRef, ViewChild, HostListener, Output, EventEmitter, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig, ComponentEvent } from '../../models/grid-component.model';
import { GridItemComponent } from '../grid-item/grid-item.component';

@Component({
  selector: 'app-grid-container',
  standalone: true,
  imports: [CommonModule, GridItemComponent],
  templateUrl: './grid-container.component.html',
  styleUrls: ['./grid-container.component.scss']
})
export class GridContainerComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() configs: GridComponentConfig[] = [];
  @Input() columns: number = 12; // Formulario con grid de 12 columnas

  @Output() componentEvent = new EventEmitter<ComponentEvent>();

  @ViewChild('gridWrapper') gridWrapper!: ElementRef;

  gridAutoRows: string = '0px';

  private resizeObserver!: ResizeObserver;

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {}

  ngAfterViewInit() {
    this.calculateRowHeight();

    // Set up a resize observer to keep cells square whenever the container resizes
    this.resizeObserver = new ResizeObserver(() => {
      this.calculateRowHeight();
    });

    if (this.gridWrapper?.nativeElement) {
      this.resizeObserver.observe(this.gridWrapper.nativeElement);
    }
  }

  ngOnDestroy() {
    if (this.resizeObserver && this.gridWrapper?.nativeElement) {
      this.resizeObserver.unobserve(this.gridWrapper.nativeElement);
    }
  }

  private calculateRowHeight() {
    if (this.gridWrapper?.nativeElement) {
      // We calculate row height based on width to make perfect squares
      const containerWidth = this.gridWrapper.nativeElement.clientWidth;
      const cellWidth = containerWidth / this.columns;
      this.gridAutoRows = `${cellWidth}px`;
    }
  }

  handleComponentEvent(event: ComponentEvent) {
    this.componentEvent.emit(event);
  }
}
