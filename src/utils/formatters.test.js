import { describe, it, expect } from 'vitest';
import { formatPrice, formatProductName } from './formatters';

describe('Formatters Utils', () => {
  describe('formatPrice', () => {
    it('debería formatear un número como precio en euros', () => {
      const result = formatPrice(29.99);
      expect(result).toMatch(/29[.,]99/);
    });

    it('debería manejar valores enteros', () => {
      const result = formatPrice(50);
      expect(result).toMatch(/50/);
    });

    it('debería manejar valores con decimales largos', () => {
      const result = formatPrice(19.999);
      expect(result).toBeDefined();
    });
  });

  describe('formatProductName', () => {
    it('debería capitalizar la primera letra', () => {
      const result = formatProductName('iphone 13');
      expect(result[0]).toBe(result[0].toUpperCase());
    });

    it('debería manejar nombres vacíos', () => {
      const result = formatProductName('');
      expect(result).toBe('');
    });

    it('debería manejar nombres con espacios múltiples', () => {
      const result = formatProductName('samsung   galaxy   s21');
      expect(result).toBeDefined();
    });
  });
});
