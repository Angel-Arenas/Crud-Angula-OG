import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../modelos/usuario.model';

export interface FormularioData {
  nombre: string;
  email: string;
  rol: string;
}

@Component({
  selector: 'app-usuario-formulario',
  standalone: true,                      // ← standalone
  imports: [CommonModule, FormsModule],  // ← cada componente importa lo suyo
  templateUrl: './usuario-formulario.component.html',
  styleUrls: ['./usuario-formulario.component.css']
})
export class UsuarioFormularioComponent implements OnChanges {

  // ── @Input() ──────────────────────────────────────────────────────
  // null = modo CREAR | con valor = modo EDITAR
  @Input() usuarioEditar: Usuario | null = null;
  @Input() cargando: boolean = false;

  // ── @Output() ─────────────────────────────────────────────────────
  @Output() guardar  = new EventEmitter<FormularioData>();
  @Output() cancelar = new EventEmitter<void>();

  roles = ['Admin', 'Editor', 'Viewer'];

  formulario: FormularioData = { nombre: '', email: '', rol: 'Viewer' };
  errores: Partial<Record<keyof FormularioData, string>> = {};

  get modoEditar(): boolean {
    return this.usuarioEditar !== null;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['usuarioEditar']) {
      if (this.usuarioEditar) {
        this.formulario = {
          nombre: this.usuarioEditar.nombre,
          email:  this.usuarioEditar.email,
          rol:    this.usuarioEditar.rol,
        };
      } else {
        this.limpiar();
      }
      this.errores = {};
    }
  }

  onGuardar(): void {
    if (!this.validar()) return;
    this.guardar.emit({ ...this.formulario });
  }

  onCancelar(): void {
    this.cancelar.emit();
    this.limpiar();
  }

  limpiarError(campo: keyof FormularioData): void {
    delete this.errores[campo];
  }

  private limpiar(): void {
    this.formulario = { nombre: '', email: '', rol: 'Viewer' };
    this.errores = {};
  }

  private validar(): boolean {
    this.errores = {};
    if (!this.formulario.nombre.trim()) {
      this.errores.nombre = 'El nombre es requerido.';
    }
    if (!this.formulario.email.trim()) {
      this.errores.email = 'El email es requerido.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formulario.email)) {
      this.errores.email = 'El email no tiene un formato válido.';
    }
    return Object.keys(this.errores).length === 0;
  }
}