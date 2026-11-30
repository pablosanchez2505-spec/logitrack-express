import { Injectable, computed, signal } from '@angular/core';
import { PackageStatus, WarehousePackage } from '../models/package.model';

const INITIAL_PACKAGES: readonly WarehousePackage[] = [
  { id: '8f3c1a52-6a1e-4b0e-9d52-1d6b7f0a0001', trackingCode: 'LTK-1001-ES', destinationHub: 'Madrid Coslada', weightKg: 12.4, priority: 'CRITICAL', status: 'IN_TRANSIT', timestamp: new Date('2026-11-30T07:45:00') },
  { id: '8f3c1a52-6a1e-4b0e-9d52-1d6b7f0a0002', trackingCode: 'LTK-1002-ES', destinationHub: 'Barcelona El Prat', weightKg: 3.1, priority: 'STANDARD', status: 'IN_TRANSIT', timestamp: new Date('2026-11-30T07:52:00') },
  { id: '8f3c1a52-6a1e-4b0e-9d52-1d6b7f0a0003', trackingCode: 'LTK-1003-ES', destinationHub: 'Valencia Silla', weightKg: 25.0, priority: 'LOW', status: 'INSPECTED', timestamp: new Date('2026-11-30T08:03:00') },
  { id: '8f3c1a52-6a1e-4b0e-9d52-1d6b7f0a0004', trackingCode: 'LTK-1004-ES', destinationHub: 'Sevilla San Pablo', weightKg: 8.7, priority: 'CRITICAL', status: 'REJECTED', timestamp: new Date('2026-11-30T08:10:00') },
  { id: '8f3c1a52-6a1e-4b0e-9d52-1d6b7f0a0005', trackingCode: 'LTK-1005-ES', destinationHub: 'Bilbao Sondika', weightKg: 1.9, priority: 'STANDARD', status: 'IN_TRANSIT', timestamp: new Date('2026-11-30T08:21:00') },
  { id: '8f3c1a52-6a1e-4b0e-9d52-1d6b7f0a0006', trackingCode: 'LTK-1006-ES', destinationHub: 'Zaragoza Plaza', weightKg: 17.6, priority: 'LOW', status: 'IN_TRANSIT', timestamp: new Date('2026-11-30T08:34:00') },
];

@Injectable({ providedIn: 'root' })
export class PackageService {
  // Estado privado y mutable solo desde el servicio; la vista recibe una señal de solo lectura.
  private readonly state = signal<readonly WarehousePackage[]>(INITIAL_PACKAGES);

  readonly packages = this.state.asReadonly();
  readonly total = computed(() => this.state().length);

  updateStatus(id: string, newStatus: PackageStatus): void {
    // Actualización inmutable: se crea un array nuevo y un objeto nuevo.
    this.state.update((list) => list.map((p) => (p.id === id ? { ...p, status: newStatus } : p)));
  }
}
