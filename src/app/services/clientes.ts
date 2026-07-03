
import { Injectable } from '@angular/core';
// If the external Cliente model is missing, define a minimal local interface
// to satisfy type references. Adjust or remove if the real model is added.
export interface Cliente {
  cliente_id: number;
  nombre?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  clientes: Cliente[] = [];

  constructor() { }

  obtenerClientes(): Cliente[] {
    return this.clientes;
  }

  agregarCliente(cliente: Cliente): void {
    this.clientes.push(cliente);
  }

  eliminarCliente(id: number): void {
    this.clientes = this.clientes.filter(
      c => c.cliente_id !== id
    );
  }
}
