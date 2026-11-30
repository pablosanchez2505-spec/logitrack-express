import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { IonContent, IonHeader, IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList, IonSearchbar, IonSegment, IonSegmentButton, IonTitle, IonToolbar } from '@ionic/angular';
import { PackageCardComponent } from '../components/package-card/package-card.component';
import { PackagePriority, StatusChangeEvent } from '../models/package.model';
import { PackageService } from '../services/package.service';

type PriorityFilter = PackagePriority | 'ALL';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonItemSliding, IonItemOptions, IonItemOption, PackageCardComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  private readonly service = inject(PackageService);

  readonly searchTerm = signal('');
  readonly priorityFilter = signal<PriorityFilter>('ALL');

  // Tarea 5: filtrado reactivo con computed() en lugar de RxJS manual (sin suscripciones, sin fugas).
  readonly filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const prio = this.priorityFilter();
    return this.service
      .packages()
      .filter((p) => (prio === 'ALL' || p.priority === prio) && p.trackingCode.toLowerCase().includes(term));
  });

  onSearch(value: string | null | undefined): void {
    this.searchTerm.set(value ?? '');
  }

  onPriority(value: string | number | undefined): void {
    this.priorityFilter.set((value as PriorityFilter) ?? 'ALL');
  }

  onStatusChange(e: StatusChangeEvent): void {
    this.service.updateStatus(e.id, e.newStatus);
  }
}
