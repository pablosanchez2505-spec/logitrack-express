import { TestBed } from '@angular/core/testing';
import { PackageService } from './package.service';

describe('PackageService', () => {
  let service: PackageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageService);
  });

  it('expone 6 paquetes mockeados', () => {
    expect(service.total()).toBe(6);
  });

  it('actualiza el estado de forma inmutable', () => {
    const before = service.packages();
    const target = before[0];
    service.updateStatus(target.id, 'REJECTED');
    const after = service.packages();
    expect(after).not.toBe(before); // array nuevo
    expect(after[0]).not.toBe(target); // objeto nuevo
    expect(after[0].status).toBe('REJECTED');
    expect(target.status).toBe('IN_TRANSIT'); // el original no se muta
  });
});
