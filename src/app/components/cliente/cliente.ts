
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Cliente } from '../../models/cliente';
import { ClientesService } from '../../services/clientes';

@Component({
  selector: 'app-clientes',
  template: `
    <div class="clientes-component">
      <h2>Clientes</h2>
      <form (ngSubmit)="agregarCliente()">
        <input [(ngModel)]="nuevoCliente.nombre" name="nombre" placeholder="Nombre" />
        <input [(ngModel)]="nuevoCliente.apellido" name="apellido" placeholder="Apellido" />
        <input [(ngModel)]="nuevoCliente.email" name="email" placeholder="Email" />
        <input [(ngModel)]="nuevoCliente.telefono" name="telefono" placeholder="Telefono" />
        <button type="submit">Agregar</button>
      </form>
      <ul>
        <li *ngFor="let c of clientes">{{c.nombre}} {{c.apellido}} - {{c.email}}</li>
      </ul>
    </div>
  `,
  styles: [
    `
    .clientes-component { font-family: Arial, sans-serif; }
    input { display: block; margin: 4px 0; }
    `
  ]
  ,
  providers: [ClientesService],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class ClientesComponent {

  clientes: Cliente[] = [];

  nuevoCliente: Cliente = {
    cliente_id: 0,
    nombre: '',
    apellido: '',
    email: '',
    telefono: ''
  };

  constructor(@Inject(ClientesService) private clienteService: ClientesService) {
    this.actualizarClientes();
  }

  private actualizarClientes(): void {
    this.clientes = this.clienteService.obtenerClientes() as unknown as Cliente[];
  }

  agregarCliente(): void {
    this.clienteService.agregarCliente({
      ...this.nuevoCliente
    });

    this.actualizarClientes();

    // Limpiar formulario
    this.nuevoCliente = {
      cliente_id: 0,
      nombre: '',
      apellido: '',
      email: '',
      telefono: ''
    };
  }
}
