import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Usuario } from '../../modelos/usuario.model';

@Component({
  selector: 'app-usuario-papelera',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuario-papelera.component.html',
  styleUrls: ['./usuario-papelera.component.css']
})
export class UsuarioPapeleraComponent {

  @Input() usuarios: Usuario[] = [];
  @Input() cargando: boolean = false;

  @Output() restaurar = new EventEmitter<number>();

  mostrar = false;

  get total(): number { return this.usuarios.length; }

  formatearFecha(fecha: string): string {
    if (!fecha) return '—';
    const [anio, mes, dia] = fecha.split('-');
    return `${dia}/${mes}/${anio}`;
  }

  onRestaurar(id: number): void { this.restaurar.emit(id); }
  toggleMostrar(): void         { this.mostrar = !this.mostrar; }
}