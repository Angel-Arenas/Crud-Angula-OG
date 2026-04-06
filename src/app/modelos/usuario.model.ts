export interface Usuario {
  id: number;
  nombreCompleto: string;
  email: string;
  telefono: string;
  fechaNacimiento: string; // ISO 8601: 'YYYY-MM-DD'
  estaActivo: boolean;
}

export interface FormularioData {
  nombreCompleto: string;
  email: string;
  telefono: string;
  fechaNacimiento: string;
}