
import { Injectable } from '@angular/core';
import { Venta } from '../models/venta';

@Injectable({
  providedIn: 'root'
})
export class VentasService {

  ventas: Venta[] = [];

  constructor() { }

  obtenerVentas(): Venta[] {
    return this.ventas;
  }

  registrarVenta(venta: Venta): void {
    this.ventas.push(venta);
  }
}

