

import { Component, Inject } from '@angular/core';
import { Venta } from '../../models/venta';

// Minimal local stub of VentasService to avoid missing-module errors.
// This keeps behavior simple and local to this file.
export class VentasService {
  private ventas: Venta[] = [];

  registrarVenta(venta: Venta): void {
    const id = this.ventas.length + 1;
    this.ventas.push({ ...venta, venta_id: id });
  }

  obtenerVentas(): Venta[] {
    return this.ventas.slice();
  }
}


@Component({
  selector: 'app-ventas',
  template: `<div>Ventas component</div>`
})
export class VentasComponent {

  ventas: Venta[] = [];

  nuevaVenta: Venta = {
    venta_id: 0,
    cliente_id: 0,
    producto_id: 0,
    cantidad: 1,
    total: 0,
    fecha: new Date()
  };

  constructor(private ventaService: VentasService) {}

  registrarVenta() {

    this.ventaService.registrarVenta(
      { ...this.nuevaVenta }
    );

    this.ventas =
      this.ventaService.obtenerVentas();
  }
}


