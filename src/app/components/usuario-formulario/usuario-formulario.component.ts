import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Usuario, FormularioData } from '../../modelos/usuario.model';

@Component({
  selector: 'app-usuario-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuario-formulario.component.html',
  styleUrls: ['./usuario-formulario.component.css']
})
export class UsuarioFormularioComponent implements OnChanges {

  // ── @Input() ──────────────────────────────────────────────────────
  @Input() usuarioEditar: Usuario | null = null;
  @Input() cargando: boolean = false;

  // ── @Output() ─────────────────────────────────────────────────────
  @Output() guardar  = new EventEmitter<FormularioData>();
  @Output() cancelar = new EventEmitter<void>();

  formulario: FormularioData = {
    nombreCompleto:  '',
    email:           '',
    telefono:        '',
    fechaNacimiento: '',
  };

  errores: Partial<Record<keyof FormularioData, string>> = {};

  get modoEditar(): boolean {
    return this.usuarioEditar !== null;
  }

  // Precarga el formulario cuando el padre pasa un usuario via @Input()
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['usuarioEditar']) {
      if (this.usuarioEditar) {
        this.formulario = {
          nombreCompleto:  this.usuarioEditar.nombreCompleto,
          email:           this.usuarioEditar.email,
          telefono:        this.usuarioEditar.telefono ?? '',
          fechaNacimiento: this.usuarioEditar.fechaNacimiento,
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
    this.formulario = {
      nombreCompleto:  '',
      email:           '',
      telefono:        '',
      fechaNacimiento: '',
    };
    this.errores = {};
  }

  private validar(): boolean {
    this.errores = {};

    if (!this.formulario.nombreCompleto.trim()) {
      this.errores.nombreCompleto = 'El nombre completo es requerido.';
    }

    if (!this.formulario.email.trim()) {
      this.errores.email = 'El email es requerido.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formulario.email)) {
      this.errores.email = 'El email no tiene un formato válido.';
    }

    if (!this.formulario.fechaNacimiento) {
      this.errores.fechaNacimiento = 'La fecha de nacimiento es requerida.';
    } else {
      const hoy = new Date();
      const fecha = new Date(this.formulario.fechaNacimiento);
      if (fecha >= hoy) {
        this.errores.fechaNacimiento = 'La fecha de nacimiento debe ser anterior a hoy.';
      }
    }

    // telefono es opcional — no se valida como requerido
    return Object.keys(this.errores).length === 0;
  }
}