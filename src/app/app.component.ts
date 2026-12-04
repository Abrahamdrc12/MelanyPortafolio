import { Component, HostListener, signal } from '@angular/core';
import { RevealDirective } from './reveal.directive';
import * as D from './data';

@Component({
  selector: 'app-root',
  imports: [RevealDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly perfil = D.perfil;
  readonly contacto = D.contacto;
  readonly pilares = D.pilares;
  readonly cifras = D.cifras;
  readonly servicios = D.servicios;
  readonly ventajas = D.ventajas;
  readonly pasos = D.pasos;
  readonly experiencia = D.experiencia;
  readonly aportes = D.aportes;
  readonly educacion = D.educacion;
  readonly cursos = D.cursos;
  readonly habilidades = D.habilidades;
  readonly sectores = D.sectores;
  readonly anio = new Date().getFullYear();

  readonly menu = [
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'proceso', label: 'Cómo trabajo' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'formacion', label: 'Preparación' },
    { id: 'contacto', label: 'Contacto' },
  ];

  menuAbierto = signal(false);
  scrolled = signal(false);
  expActiva = signal(0);

  get whatsappUrl(): string {
    const msg = encodeURIComponent('Hola Melany, quiero agendar un diagnóstico contable.');
    return `https://wa.me/${this.contacto.whatsapp}?text=${msg}`;
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 30);
  }

  irA(id: string): void {
    this.menuAbierto.set(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
