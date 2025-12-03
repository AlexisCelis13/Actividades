import { Component, OnInit, OnDestroy, ChangeDetectorRef, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NoticiaService } from '../../services/noticia';
import { AuthService } from '../../services/auth';
import { Noticia } from '../../interfaces/noticia.interface';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-lista-noticias',
  imports: [DatePipe, FormsModule],
  templateUrl: './lista-noticias.html',
  styleUrl: './lista-noticias.css',
})
export class ListaNoticias implements OnInit, OnDestroy {
  noticias: Noticia[] = [];
  mostrarFormulario = false;
  modoEdicion = false;
  noticiaEditandoId: number | null = null;
  private navigationSubscription?: Subscription;
  
  // Datos del formulario
  nuevaNoticia = {
    titulo: '',
    descripcion: '',
    imagen: '',
    categoria_id: 3,
    estado_id: 1,
    usuario_id: 2,
    fecha_publicacion: new Date().toISOString().split('T')[0],
    activo: true
  };

  constructor(
    private noticiaService: NoticiaService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    // Suscribirse a eventos de navegación para recargar datos
    this.navigationSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event) => {
        if ((event as NavigationEnd).url === '/lista-noticias') {
          console.log('Navegación detectada a lista-noticias, recargando...');
          setTimeout(() => this.cargarNoticias(), 0);
        }
      });
  }

  ngOnInit() {
    console.log('ListaNoticias ngOnInit - Iniciando carga');
    this.cargarNoticias();
  }

  ngOnDestroy() {
    if (this.navigationSubscription) {
      this.navigationSubscription.unsubscribe();
    }
  }

  cargarNoticias() {
    console.log('Cargando noticias...');
    this.noticiaService.obtenerNoticias().subscribe({
      next: (noticias) => {
        console.log('✅ Noticias recibidas:', noticias);
        this.noticias = [...noticias]; // Crear nuevo array para forzar detección de cambios
        console.log('✅ Noticias asignadas al array:', this.noticias.length);
        this.cdr.markForCheck(); // Forzar detección de cambios
      },
      error: (error) => {
        console.error('❌ Error al obtener noticias:', error);
      }
    });
  }

  toggleFormulario() {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.cancelarEdicion();
    }
  }

  abrirFormularioEdicion(noticia: Noticia) {
    this.modoEdicion = true;
    this.noticiaEditandoId = noticia.id!;
    this.nuevaNoticia = {
      titulo: noticia.titulo,
      descripcion: noticia.descripcion,
      imagen: noticia.imagen,
      categoria_id: noticia.categoria_id,
      estado_id: noticia.estado_id,
      usuario_id: noticia.usuario_id,
      fecha_publicacion: noticia.fecha_publicacion.split('T')[0],
      activo: noticia.activo
    };
    this.mostrarFormulario = true;
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.noticiaEditandoId = null;
    this.limpiarFormulario();
  }

  logout() {
    if (confirm('¿Estás seguro de cerrar sesión?')) {
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        this.nuevaNoticia.imagen = base64.split(',')[1];
      };
      reader.readAsDataURL(file);
    }
  }

  crearNoticia() {
    if (!this.nuevaNoticia.titulo || !this.nuevaNoticia.descripcion || !this.nuevaNoticia.imagen) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    const noticia = {
      ...this.nuevaNoticia,
      fecha_publicacion: new Date(this.nuevaNoticia.fecha_publicacion).toISOString()
    };

    if (this.modoEdicion && this.noticiaEditandoId) {
      // Actualizar noticia existente
      this.noticiaService.actualizarNoticia(this.noticiaEditandoId, noticia).subscribe({
        next: (response) => {
          console.log('✅ Noticia actualizada exitosamente', response);
          alert('Noticia actualizada exitosamente');
          this.cancelarEdicion();
          this.mostrarFormulario = false;
          this.cargarNoticias();
        },
        error: (error) => {
          console.error('❌ Error al actualizar noticia:', error);
          alert('Error al actualizar noticia: ' + JSON.stringify(error.error?.errors || error.error?.message || error.message));
        }
      });
    } else {
      // Crear nueva noticia
      this.noticiaService.crearNoticia(noticia).subscribe({
        next: (response) => {
          console.log('✅ Noticia creada exitosamente', response);
          alert('Noticia creada exitosamente');
          this.limpiarFormulario();
          this.mostrarFormulario = false;
          this.cargarNoticias();
        },
        error: (error) => {
          console.error('❌ Error al crear noticia:', error);
          alert('Error al crear noticia: ' + JSON.stringify(error.error?.errors || error.error?.message || error.message));
        }
      });
    }
  }

  limpiarFormulario() {
    this.nuevaNoticia = {
      titulo: '',
      descripcion: '',
      imagen: '',
      categoria_id: 3,
      estado_id: 1,
      usuario_id: 2,
      fecha_publicacion: new Date().toISOString().split('T')[0],
      activo: true
    };
  }

  eliminarNoticia(id: number) {
    if (!confirm('¿Estás seguro de eliminar esta noticia?')) {
      return;
    }

    this.noticiaService.eliminarNoticia(id).subscribe({
      next: (response) => {
        console.log('✅ Noticia eliminada', response);
        alert('Noticia eliminada exitosamente');
        this.cargarNoticias();
      },
      error: (error) => {
        console.error('❌ Error al eliminar noticia:', error);
        alert('Error al eliminar noticia: ' + (error.error?.message || error.message));
      }
    });
  }
}
