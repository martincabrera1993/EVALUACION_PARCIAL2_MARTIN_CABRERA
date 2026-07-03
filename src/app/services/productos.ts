
import { Injectable } from '@angular/core';

export interface Producto {
  producto_id: number;
  nombre?: string;
  precio?: number;
  cantidad?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  productos: Producto[] = [];

  constructor() { }

  obtenerProductos(): Producto[] {
    return this.productos;
  }

  agregarProducto(producto: Producto): void {
    this.productos.push(producto);
  }

  eliminarProducto(id: number): void {
    this.productos = this.productos.filter(
      p => p.producto_id !== id
    );
  }
}
