import { Component, Input, Output, EventEmitter, HostBinding, HostListener, ViewChild, ViewContainerRef, OnInit, ComponentRef, OnDestroy, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig, ComponentEvent } from '../../models/grid-component.model';
import { TitleComponent } from '../specific/title/title.component';
import { LabelComponent } from '../specific/label/label.component';
import { ImageComponent } from '../specific/image/image.component';

import { TableComponent } from '../specific/table/table.component';
import { BarComponent } from '../specific/bar/bar.component';
import { TextInputComponent } from '../specific/text-input/text-input.component';
import { FitTextComponent } from '../specific/fit-text/fit-text.component';
import { ScaledTextComponent } from '../specific/scaled-text/scaled-text.component';
import { SliderComponent } from '../specific/slider/slider.component';

@Component({
  selector: 'app-grid-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grid-item.component.html',
  styleUrls: ['./grid-item.component.scss']
})
export class GridItemComponent implements OnInit, OnDestroy {
  @Input() config!: GridComponentConfig;
  @Output() componentEvent = new EventEmitter<ComponentEvent>();

  @ViewChild('dynamicComponentContainer', { read: ViewContainerRef, static: true })
  dynamicComponentContainer!: ViewContainerRef;

  private componentRef?: ComponentRef<any>;

  // --- Host Bindings for Grid ---
  @HostBinding('style.grid-column-start') get gridColumnStart() {
    return this.config?.x + 1; // CSS Grid is 1-indexed
  }
  @HostBinding('style.grid-column-end') get gridColumnEnd() {
    return `span ${this.config?.cols}`;
  }
  @HostBinding('style.grid-row-start') get gridRowStart() {
    return this.config?.y + 1;
  }
  @HostBinding('style.grid-row-end') get gridRowEnd() {
    return `span ${this.config?.rows}`;
  }
  @HostBinding('style.background') get background() {
    return this.config?.background || 'transparent';
  }
  @HostBinding('style.border-image-source') get borderImageSource() {
    return this.config?.frameImage ? `url(${this.config.frameImage})` : 'none';
  }
  @HostBinding('class.has-frame') get hasFrame() {
    return !!this.config?.frameImage;
  }
  @HostBinding('class.is-inactive') get isInactive() {
    return this.config?.active === false;
  }

  ngOnInit() {
    this.loadComponent();
  }

  ngOnDestroy() {
    if (this.componentRef) {
      this.componentRef.destroy();
    }
  }

  private loadComponent() {
    this.dynamicComponentContainer.clear();

    const componentMap: Record<string, any> = {
      'Title': TitleComponent,
      'Label': LabelComponent,
      'Image': ImageComponent,
      'Table': TableComponent,
      'Bar': BarComponent,
      'TextInput': TextInputComponent,
      'FitText': FitTextComponent,
      'ScaledText': ScaledTextComponent,
      'Slider': SliderComponent
    };

    if (this.config.type === 'Container') {
      import('../specific/container/container.component').then(m => {
        this.instantiateComponent(m.ContainerComponent);
      });
      return;
    }

    const componentType = componentMap[this.config.type];

    if (componentType) {
      this.instantiateComponent(componentType);
    } else {
      console.warn(`Component type '${this.config.type}' is not recognized.`);
    }
  }

  private instantiateComponent(componentType: Type<any>) {
    this.componentRef = this.dynamicComponentContainer.createComponent(componentType);

    // Pass the config to the instantiated component
    this.componentRef.instance.config = this.config;

    // Listen to specific events from child if it has specificEvent Output
    if (this.componentRef.instance.specificEvent) {
      this.componentRef.instance.specificEvent.subscribe((event: Partial<ComponentEvent>) => {
        this.handleSpecificComponentEvent(event);
      });
    }
  }

  // --- Host Listeners for generic event emitting ---
  @HostListener('click', ['$event'])
  onClick(event: Event) { this.emitEvent('click', event); }

  @HostListener('dblclick', ['$event'])
  onDblClick(event: Event) { this.emitEvent('dblclick', event); }

  @HostListener('mouseenter', ['$event'])
  onMouseEnter(event: Event) { this.emitEvent('mouseenter', event); }

  @HostListener('mouseleave', ['$event'])
  onMouseLeave(event: Event) { this.emitEvent('mouseleave', event); }

  @HostListener('mousedown', ['$event'])
  onMouseDown(event: Event) { this.emitEvent('mousedown', event); }

  @HostListener('mouseup', ['$event'])
  onMouseUp(event: Event) { this.emitEvent('mouseup', event); }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: Event) { this.emitEvent('mousemove', event); }

  private emitEvent(type: string, event: Event) {
    if (this.config?.active === false) return; // Don't emit if inactive
    this.componentEvent.emit({
      componentId: this.config?.id,
      type: type,
      event: event
    });
  }

  handleSpecificComponentEvent(event: Partial<ComponentEvent>) {
    this.componentEvent.emit({
      componentId: event.componentId || this.config.id,
      type: event.type || 'custom',
      event: event.event as Event,
      value: event.value,
      state: event.state
    });
  }
}
