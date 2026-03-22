import { Component, Input, Output, EventEmitter, ViewChild, ViewContainerRef, ComponentRef, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig, ComponentEvent } from '../../../models/grid-component.model';
import { GridContainerComponent } from '../../grid-container/grid-container.component';

@Component({
  selector: 'app-container',
  standalone: true,
  imports: [CommonModule, GridContainerComponent],
  template: `
    <div class="nested-container-wrapper">
      <ng-container *ngIf="config.children && config.children.length > 0">
         <app-grid-container
            [configs]="config.children"
            [columns]="12"
            (componentEvent)="relayEvent($event)">
         </app-grid-container>
      </ng-container>

      <ng-container #externalComponentContainer></ng-container>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .nested-container-wrapper {
      width: 100%;
      height: 100%;
      overflow: hidden;
      position: relative;
    }
    app-grid-container {
      width: 100%;
      height: 100%;
      display: block;
    }
  `]
})
export class ContainerComponent implements AfterViewInit {
  @Input() config!: GridComponentConfig;
  @Output() specificEvent = new EventEmitter<Partial<ComponentEvent>>();

  @ViewChild('externalComponentContainer', { read: ViewContainerRef }) externalContainer!: ViewContainerRef;

  ngAfterViewInit() {
    this.loadExternalComponent();
  }

  private loadExternalComponent() {
    if (this.config.externalComponent && this.externalContainer) {
      this.externalContainer.clear();
      const componentRef = this.externalContainer.createComponent(this.config.externalComponent);

      // Pass the configured inputs dynamically to the instantiated component
      if (this.config.externalInputs) {
        Object.keys(this.config.externalInputs).forEach(key => {
          (componentRef.instance as any)[key] = this.config.externalInputs![key];
        });
      }
    }
  }

  relayEvent(event: ComponentEvent) {
    // We bubble up events from nested components to the parent generic component
    this.specificEvent.emit(event);
  }
}
