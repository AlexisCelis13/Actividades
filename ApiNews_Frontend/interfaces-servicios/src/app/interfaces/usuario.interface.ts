export interface Usuario {
  id?: number;
  perfil_id: number;
  nombre: string;
  apellido: string;
  email: string;
  password?: string;
  activo: boolean;
}

export interface LoginResponse {
  message: string;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  perfil_id?: number;
}
