// Demostración empírica del riesgo de fuga de la propuesta de la IA.
// La fuente (searchTerm$) vive en un servicio providedIn:'root' => más larga que el componente.
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';

const searchTerm$ = new Subject();            // estado del servicio (vida = aplicación)
let alive = 0;                                 // instancias de "componente" vivas

class HomeAI {                                 // versión propuesta por la IA
  results = [];
  constructor() {
    alive++;
    this.sub = searchTerm$.pipe(debounceTime(0), distinctUntilChanged(),
      switchMap((t) => of([t]))).subscribe((d) => { this.results = d; });
  }
  ngOnDestroy() { alive--; /* la IA no cancela la suscripción */ }
}
class HomeFixed {                              // versión corregida con takeUntil (equivale a takeUntilDestroyed)
  results = []; destroy$ = new Subject();
  constructor() {
    alive++;
    searchTerm$.pipe(debounceTime(0), distinctUntilChanged(), switchMap((t) => of([t])),
      takeUntil(this.destroy$)).subscribe((d) => { this.results = d; });
  }
  ngOnDestroy() { alive--; this.destroy$.next(); this.destroy$.complete(); }
}

for (const [name, Cls] of [['IA (sin cancelar)', HomeAI], ['Corregida (takeUntil)', HomeFixed]]) {
  const before = searchTerm$.observers.length;
  const pages = Array.from({ length: 100 }, () => new Cls());   // 100 navegaciones a la página
  pages.forEach((p) => p.ngOnDestroy());                         // el router destruye las 100 páginas
  console.log(`${name.padEnd(24)} componentes destruidos: 100 | suscriptores aún activos en searchTerm$: ${searchTerm$.observers.length - before}`);
  searchTerm$.observers.forEach((o) => o.unsubscribe?.());
}
