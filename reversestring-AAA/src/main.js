import { StringInverter } from './core/Inverter.js';
import { InverterView } from './ui/View.js';

// Inyección de dependencias
const logic = new StringInverter();
document.addEventListener('DOMContentLoaded', () => {
  new InverterView(logic);
});