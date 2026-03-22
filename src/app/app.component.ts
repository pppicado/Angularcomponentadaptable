import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridContainerComponent } from './components/grid-container/grid-container.component';
import { GridComponentConfig, ComponentEvent } from './models/grid-component.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GridContainerComponent],
  template: `
    <div style="padding: 20px; max-width: 1200px; margin: 0 auto; background: #fafafa;">
      <h1>Angular 16 Dynamic Grid Framework</h1>
      <p>Log de Eventos (Últimos 5):</p>
      <ul>
        <li *ngFor="let log of logs">{{ log }}</li>
      </ul>
      <div style="border: 2px solid #ccc; padding: 10px; background: white;">
        <app-grid-container [configs]="testConfigs" [columns]="12" (componentEvent)="onComponentEvent($event)"></app-grid-container>
      </div>
    </div>
  `
})
export class AppComponent {
  logs: string[] = [];

  testConfigs: GridComponentConfig[] = [
    // --- Row 1 ---
    {
      id: 'title-1', type: 'Title',
      x: 0, y: 0, cols: 6, rows: 1,
      visible: true, active: true,
      data: '¡Bienvenido al Dashboard!',
      background: '#e3f2fd',
      alignment: 'center'
    },
    {
      id: 'label-1', type: 'Label',
      x: 6, y: 0, cols: 6, rows: 1,
      visible: true, active: true,
      data: 'Etiqueta de Sistema: Activo',
      background: '#e8f5e9',
      alignment: 'left'
    },

    // --- Row 2-3 ---
    {
      id: 'image-toggle', type: 'Image',
      x: 0, y: 1, cols: 3, rows: 2,
      visible: true, active: true,
      background: '#fff',
      images: [
        'https://placehold.co/150x150/white/black?text=Normal',
        'https://placehold.co/150x150/blue/white?text=Hover',
        'https://placehold.co/150x150/red/white?text=Pressed',
        'https://placehold.co/150x150/green/white?text=Selected'
      ],
      frameImage: 'https://placehold.co/100/orange/orange' // Mock frame
    },
    {
      id: 'text-input-1', type: 'TextInput',
      x: 3, y: 1, cols: 3, rows: 1,
      visible: true, active: true,
      data: 'Solo letras',
      background: '#fff',
      validations: {
        allowedChars: '^[a-zA-Z]*$',
        required: true
      }
    },
    {
      id: 'slider-1', type: 'Slider',
      x: 3, y: 2, cols: 3, rows: 1,
      visible: true, active: true,
      min: 0, max: 100, data: 50,
      background: '#fce4ec'
    },
    {
      id: 'container-nested', type: 'Container',
      x: 6, y: 1, cols: 6, rows: 2,
      visible: true, active: true,
      background: '#f5f5f5',
      children: [
        {
           id: 'nested-bar', type: 'Bar',
           x: 0, y: 0, cols: 12, rows: 1,
           visible: true, active: true,
           data: 75
        },
        {
           id: 'nested-fit-text', type: 'FitText',
           x: 0, y: 1, cols: 6, rows: 1,
           visible: true, active: true,
           data: 'Texto Ajustado',
           background: '#fff9c4'
        },
        {
           id: 'nested-scaled-text', type: 'ScaledText',
           x: 6, y: 1, cols: 6, rows: 1,
           visible: true, active: true,
           data: 'Texto Proporcional',
           background: '#dcedc8'
        }
      ]
    },

    // --- Row 4-6 ---
    {
      id: 'table-1', type: 'Table',
      x: 0, y: 3, cols: 12, rows: 3,
      visible: true, active: true,
      tableColumns: ['ID', 'Nombre', 'Estado'],
      tableData: [
        { ID: 1, Nombre: 'Componente 1', Estado: 'OK' },
        { ID: 2, Nombre: 'Componente 2', Estado: 'Warning' },
        { ID: 3, Nombre: 'Componente 3', Estado: 'Error' }
      ]
    }
  ];

  onComponentEvent(event: ComponentEvent) {
    if (event.type === 'mousemove' || event.type === 'mouseleave' || event.type === 'mouseenter') return; // Ignore spammy events for logs

    let msg = `[${event.componentId}] ${event.type}`;
    if (event.value !== undefined) msg += ` - Valor: ${event.value}`;
    if (event.state !== undefined) msg += ` - Estado: ${JSON.stringify(event.state)}`;

    this.logs.unshift(msg);
    if (this.logs.length > 5) this.logs.pop();
  }
}
