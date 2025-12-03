import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estado } from '../interfaces/estado.interface';

@Injectable({
  providedIn: 'root',
})
export class EstadoService {
  private apiUrl = 'http://localhost:3000/api/estados';

  constructor(private http: HttpClient) { }

  private getHeaders() {
    let token = '';
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      token = localStorage.getItem('auth_token') || '';
    }
    return {
      headers: {
        'Authorization': token ? `Bearer ${token}` : ''
      }
    };
  }

  obtenerEstados(): Observable<Estado[]> {
    return this.http.get<Estado[]>(this.apiUrl);
  }

  crearEstado(): Observable<Estado> {
    const nuevoEstado: Estado = {
      nombre: "Sonora",
      abreviacion: "SON",
      activo: true,
      UserAlta: 'Admin',
      FechaAlta: '1990-01-01',
      UserMod: '',
      FechaMod: '1990-01-01',
      UserBaja: '',
      FechaBaja: '1990-01-01',
    };
    return this.http.post<Estado>(this.apiUrl, nuevoEstado, this.getHeaders());
  }

  actualizarEstado(id: number): Observable<Estado> {
    const estadoActualizado: Estado = {
      nombre: "Yucatan",
      abreviacion: "YUC",
      activo: true,
      UserAlta: 'Admin',
      FechaAlta: '1990-01-01',
      UserMod: '',
      FechaMod: '1990-01-01',
      UserBaja: '',
      FechaBaja: '1990-01-01',
    };
    return this.http.put<Estado>(this.apiUrl + '/' + id, estadoActualizado, this.getHeaders());
  }

  eliminarEstado(id: number): Observable<any> {
    return this.http.delete(this.apiUrl + '/' + id, this.getHeaders());
  }
}
