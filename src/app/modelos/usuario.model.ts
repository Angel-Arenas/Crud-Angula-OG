export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  eliminado: boolean;
}

export interface ApiResponse<T> {
  data: T;
  mensaje: string;
  exito: boolean;
}