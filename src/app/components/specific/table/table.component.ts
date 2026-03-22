import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridComponentConfig } from '../../../models/grid-component.model';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th *ngFor="let col of config.tableColumns">{{ col }}</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let row of config.tableData">
            <td *ngFor="let col of config.tableColumns">
              {{ row[col] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .table-container {
      width: 100%;
      height: 100%;
      overflow: auto; /* Enable scrolling if data exceeds the block */
      padding: 4px;
      box-sizing: border-box;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
      text-align: left;
    }
    th, td {
      border: 1px solid #ddd;
      padding: 8px;
    }
    th {
      background-color: #f2f2f2;
      font-weight: bold;
    }
    tr:nth-child(even) {
      background-color: #f9f9f9;
    }
    tr:hover {
      background-color: #f1f1f1;
    }
  `]
})
export class TableComponent {
  @Input() config!: GridComponentConfig;
}