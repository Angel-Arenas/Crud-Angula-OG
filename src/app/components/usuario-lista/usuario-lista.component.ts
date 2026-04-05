import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Usuario } from '../../modelos/usuario.model';

@Component({
  selector: 'app-usuario-lista',
  standalone: true,            // ← standalone
  imports: [CommonModule],     // ← solo necesita *ngFor, *ngIf, ngClass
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

  onEditar(usuario: Usuario): void {
    this.editar.emit(usuario);
  }

  onEliminar(id: number): void {
    this.eliminar.emit(id);
  }

  onNuevo(): void {
    this.nuevo.emit();
  }
}