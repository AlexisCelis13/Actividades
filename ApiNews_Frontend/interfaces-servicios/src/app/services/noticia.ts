import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Noticia } from '../interfaces/noticia.interface';

@Injectable({
  providedIn: 'root',
})
export class NoticiaService {
  private apiUrl = 'http://localhost:3000/api/noticias';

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

  obtenerNoticias(): Observable<Noticia[]> {
    return this.http.get<Noticia[]>(this.apiUrl);
  }

  crearNoticia(noticia: any): Observable<Noticia> {
    return this.http.post<Noticia>(this.apiUrl, noticia, this.getHeaders());
  }

  actualizarNoticia(id: number, noticia: any): Observable<Noticia> {
    return this.http.put<Noticia>(this.apiUrl + '/' + id, noticia, this.getHeaders());
  }

  eliminarNoticia(id: number): Observable<any> {
    return this.http.delete(this.apiUrl + '/' + id, {
      ...this.getHeaders(),
      responseType: 'text' as 'json'
    });
  }
}
