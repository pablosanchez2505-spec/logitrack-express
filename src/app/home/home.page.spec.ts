import { TestBed } from '@angular/core/testing';
import { HomePage } from './home.page';

describe('HomePage · filtrado reactivo con computed()', () => {
  let page: HomePage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    page = TestBed.runInInjectionContext(() => new HomePage());
  });

  it('sin filtros devuelve todos los paquetes', () => {
    expect(page.filtered().length).toBe(6);
  });

  it('filtra por código de seguimiento sin distinguir mayúsculas', () => {
    page.onSearch(' ltk-1003 ');
    expect(page.filtered().map((p) => p.trackingCode)).toEqual(['LTK-1003-ES']);
  });

  it('combina búsqueda y prioridad', () => {
    page.onPriority('CRITICAL');
    expect(page.filtered().length).toBe(2);
    page.onSearch('1004');
    expect(page.filtered().map((p) => p.trackingCode)).toEqual(['LTK-1004-ES']);
  });

  it('la lista filtrada refleja un cambio de estado (una sola fuente de verdad)', () => {
    page.onSearch('1001');
    page.onStatusChange({ id: page.filtered()[0].id, newStatus: 'INSPECTED' });
    expect(page.filtered()[0].status).toBe('INSPECTED');
  });

  it('un término nulo equivale a cadena vacía', () => {
    page.onSearch(null);
    expect(page.filtered().length).toBe(6);
  });
});
