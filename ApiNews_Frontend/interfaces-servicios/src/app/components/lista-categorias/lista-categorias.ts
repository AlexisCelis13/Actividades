import { Component, OnInit } from '@angular/core';
import { CategoriaService } from '../../services/categoria';
import { Categoria } from '../../interfaces/categoria.interface';

@Component({
  selector: 'app-lista-categorias',
  imports: [],
  templateUrl: './lista-categorias.html',
  styleUrl: './lista-categorias.css',
})
export class ListaCategorias implements OnInit {
  categorias: Categoria[] = [];

  constructor(private categoriaService: CategoriaService) { }

  ngOnInit() {
    this.categoriaService.obtenerCategorias().subscribe(categorias => {
      this.categorias = categorias;
    });
  }

  crearNuevaCategoria() {
    const timestamp = new Date().getTime();
    const nuevaCategoria: any = {
      nombre: `Categoría ${timestamp}`,
      descripcion: `Descripción de la categoría creada el ${new Date().toLocaleString()}`,
      activo: true
    };
    this.categoriaService.crearCategoria(nuevaCategoria).subscribe({
      next: (response) => {
        console.log('✅ La categoría se creó exitosamente', response);
        alert('Categoría creada exitosamente');
        this.ngOnInit();
      },
      error: (error) => {
        console.error('❌ Error al crear categoría:', error);
        console.error('Detalles del error:', error.error);
        alert('Error al crear categoría: ' + JSON.stringify(error.error?.errors || error.error?.message || error.message));
      }
    });
  }

  eliminarCategoria(id: string) {
    if (!confirm('¿Estás seguro de eliminar esta categoría?')) {
      return;
    }
    this.categoriaService.eliminarCategoria(Number(id)).subscribe({
      next: (response) => {
        console.log('✅ Se eliminó la categoría', response);
        alert('Categoría eliminada exitosamente');
        this.ngOnInit();
      },
      error: (error) => {
        console.error('❌ Error al eliminar categoría:', error);
        alert('Error al eliminar categoría: ' + (error.error?.message || error.message));
      }
    });
  }
}
