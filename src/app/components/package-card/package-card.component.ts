import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';
import { StatusChangeEvent, WarehousePackage } from '../../models/package.model';

@Component({
  selector: 'app-package-card',
  standalone: true,
  imports: [IonButton, IonIcon, DatePipe, DecimalPipe],
  templateUrl: './package-card.component.html',
  styleUrl: './package-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PackageCardComponent {
  readonly package = input.required<WarehousePackage>();
  readonly statusChange = output<StatusChangeEvent>();

  constructor() {
    addIcons({ checkmarkCircleOutline, closeCircleOutline });
  }

  mark(newStatus: 'INSPECTED' | 'REJECTED'): void {
    this.statusChange.emit({ id: this.package().id, newStatus });
  }
}
