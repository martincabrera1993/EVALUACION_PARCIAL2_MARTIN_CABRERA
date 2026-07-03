
import { Component, Inject } from '@angular/core';

// Define local Producto interface because the external module does not
// export a 'Producto' member.
interface Producto {
  producto_id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
}

@Component({
  selector: 'app-productos',
  template: '<div></div>'
})
export class ProductosComponent {

  productos: Producto[] = [];

  nuevoProducto: Producto = {
    producto_id: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0
  };

  // Use a relaxed type for the service import to avoid missing-module errors
  // Specify an injection token since the parameter uses a relaxed 'any' type
  constructor(@Inject('ProductoService') private productoService: any) {}

  agregarProducto() {
    this.productoService.agregarProducto(
      { ...this.nuevoProducto }
    );

    this.productos =
      this.productoService.obtenerProductos();
  }
}


