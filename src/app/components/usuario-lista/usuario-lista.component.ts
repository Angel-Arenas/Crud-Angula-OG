import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Usuario } from '../../modelos/usuario.model';

@Component({
  selector: 'app-usuario-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuario-lista.component.html',
  styleUrls: ['./usuario-lista.component.css']
})
export class UsuarioListaComponent {

  // ── @Input() ──────────────────────────────────────────────────────
  @Input() usuarios: Usuario[] = [];
  @Input() usuarioSeleccionadoId: number | null = null;
  @Input() cargando: boolean = false;
  @Input() error: string = '';

  // ── @Output() ─────────────────────────────────────────────────────
  @Output() editar   = new EventEmitter<Usuario>();
  @Output() eliminar = new EventEmitter<number>();
  @Output() nuevo    = new EventEmitter<void>();

  // Formatea 'YYYY-MM-DD' a 'DD/MM/YYYY' para mostrar en la tabla
  formatearFecha(fecha: string): string {
    if (!fecha) return '—';
    const [anio, mes, dia] = fecha.split('-');
    return `${dia}/${mes}/${anio}`;
  }

  onEditar(usuario: Usuario): void   { this.editar.emit(usuario); }
  onEliminar(id: number): void       { this.eliminar.emit(id); }
  onNuevo(): void                    { this.nuevo.emit(); }
}