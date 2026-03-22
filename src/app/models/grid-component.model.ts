export type GridComponentType =
  | 'Title'
  | 'Label'
  | 'Image'
  | 'Container'
  | 'Table'
  | 'Bar'
  | 'TextInput'
  | 'FitText'
  | 'ScaledText'
  | 'Slider';

export interface GridComponentConfig {
  id: string;
  type: GridComponentType;

  // Grid Positioning (in cells)
  x: number;
  y: number;
  cols: number; // width in grid cells
  rows: number; // height in grid cells

  // Display state
  visible: boolean;
  active: boolean;

  // Visuals
  background?: string; // CSS background value
  frameImage?: string; // URL for border-image
  customStyles?: Record<string, string>; // Inline styles

  // Data & Content
  data?: any; // Variable with data to show/bind

  // Component specific configurations
  alignment?: 'left' | 'center' | 'right';
  proportionalTextSize?: boolean; // For ScaledText or FitText behaviour

  // Image component specific
  images?: string[]; // 1=static, 2-3=hover/pressed, 4=toggle

  // Container component specific
  children?: GridComponentConfig[]; // Nested grid components
  externalComponent?: any; // For instantiating an external Angular component
  externalInputs?: Record<string, any>; // Inputs to pass to the external component

  // Table specific
  tableData?: any[];
  tableColumns?: string[];

  // Bar / Slider specific
  min?: number;
  max?: number;

  // TextInput specific
  validations?: {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: string; // Regex string for format
    allowedChars?: string; // Regex string for allowed keys
  };
}

export interface ComponentEvent {
  componentId: string;
  type: string; // e.g., 'click', 'mouseenter', 'change'
  event: Event;
  value?: any; // for input change/slider change
  state?: any; // e.g. toggled state for images
}
