export interface Noticia {
  id?: number;
  categoria_id: number;
  estado_id: number;
  usuario_id: number;
  titulo: string;
  fecha_publicacion: string;
  descripcion: string;
  imagen: string;
  activo: boolean;
  UserAlta?: string;
  FechaAlta?: string;
  UserMod?: string;
  FechaMod?: string;
  UserBaja?: string;
  FechaBaja?: string;
  createdAt?: string;
  updatedAt?: string;
}
