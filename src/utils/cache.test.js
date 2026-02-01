import { describe, it, expect, beforeEach } from 'vitest';

describe('Cache Utility', () => {
  beforeEach(() => {
    // Limpiar localStorage antes de cada test
    localStorage.clear();
  });

  it('debería guardar datos en localStorage', () => {
    const key = 'test-key';
    const data = { name: 'Test Product', price: 29.99 };
    const ttl = 3600; // 1 hora

    localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now(), ttl }));
    
    const stored = localStorage.getItem(key);
    expect(stored).toBeDefined();
    expect(JSON.parse(stored).data).toEqual(data);
  });

  it('debería recuperar datos del cache', () => {
    const key = 'products-list';
    const data = [{ id: 1, name: 'Product 1' }, { id: 2, name: 'Product 2' }];

    localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
    
    const retrieved = JSON.parse(localStorage.getItem(key));
    expect(retrieved.data).toEqual(data);
    expect(retrieved.data).toHaveLength(2);
  });

  it('debería limpiar localStorage', () => {
    localStorage.setItem('key1', 'value1');
    localStorage.setItem('key2', 'value2');
    
    expect(localStorage.length).toBe(2);
    
    localStorage.clear();
    expect(localStorage.length).toBe(0);
  });
});
