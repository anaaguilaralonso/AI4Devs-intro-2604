import { describe, it, expect } from 'vitest';
import { StringInverter } from '../src/core/Inverter';

describe('StringInverter Business Logic', () => {
  const inverter = new StringInverter();

  it('debe invertir una cadena alfanumérica estándar (Caso: AI4Devs)', () => {
    expect(inverter.reverse('AI4Devs')).toBe('sveD4IA');
  });

  it('clase equivalencia: cadena vacía', () => {
    expect(inverter.reverse('')).toBe('');
  });

  it('clase equivalencia: caracteres especiales y espacios', () => {
    expect(inverter.reverse('Hola Mundo!')).toBe('!odnuM aloH');
  });

  it('clase equivalencia: palíndromos', () => {
    expect(inverter.reverse('reconocer')).toBe('reconocer');
  });

  it('corner case: manejo de emojis (Unicode)', () => {
    // Los emojis suelen romperse con split('').reverse()
    expect(inverter.reverse('Hola 🚀')).toBe('🚀 aloH');
  });

  it('debe lanzar un TypeError si el input no es un string', () => {
    expect(() => inverter.reverse(12345)).toThrow(TypeError);
    expect(() => inverter.reverse(null)).toThrow(TypeError);
  });
});