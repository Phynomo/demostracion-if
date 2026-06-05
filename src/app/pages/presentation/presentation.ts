import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-presentation',
  imports: [],
  templateUrl: './presentation.html',
  styleUrl: './presentation.scss',
})
export class Presentation {
  currentSlide = 0;
  readonly totalSlides = 8;
  demoVisible = false;

  readonly codes = {
    comparison:
`// Angular 17+ — nuevo @if
@if (condicion) {
  <p>Visible si es verdadero</p>
} @else {
  <p>Visible si es falso</p>
}

// Angular 16 y anterior — *ngIf
<p *ngIf="condicion">Visible si es verdadero</p>
<p *ngIf="!condicion">Visible si es falso</p>`,

    basic:
`@if (condicion) {
  <p>Hola</p>
}`,

    withElse:
`@if (cargando) {
  <loading-spinner />
} @else {
  <app-content />
}`,

    withElseIf:
`@if (rol === 'admin') {
  <admin-panel />
} @else if (rol === 'editor') {
  <editor-panel />
} @else {
  <user-panel />
}`,

    alias:
`@if (usuario; as u) {
  <p>Hola, {{ u.nombre }}</p>
  <p>Email: {{ u.email }}</p>
}`,

    demoTemplate:
`@if (esVisible) {
  <img [src]="gatito" />
  <p>¡Ahora me ves!</p>
} @else {
  <img [src]="misterio" />
  <p>¡Ahora no me ves!</p>
}`,

    demoClass:
`export class Home {
  esVisible = false;

  toggleVisibility() {
    this.esVisible = !this.esVisible;
  }
}`,
  };

  next() {
    if (this.currentSlide < this.totalSlides - 1) this.currentSlide++;
  }

  prev() {
    if (this.currentSlide > 0) this.currentSlide--;
  }

  goTo(index: number) {
    this.currentSlide = index;
  }

  toggleDemo() {
    this.demoVisible = !this.demoVisible;
  }

  @HostListener('window:keydown', ['$event'])
  onKey(event: KeyboardEvent) {
    if (event.key === 'ArrowRight' || event.key === ' ') {
      event.preventDefault();
      this.next();
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prev();
    }
  }
}
