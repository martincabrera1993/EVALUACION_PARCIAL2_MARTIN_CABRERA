

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  productos: any[] = [
    {
      producto_id: 1,
      nombre: 'Laptop',
      descripcion: 'Core i7',
      precio: 250,
      stock: 5
    }
  ];
  clientes: any[] = [
    {
      cliente_id: 1,
      nombre: 'Martin',
      apellido: 'Cabrera',
      email: 'martin@gmail.com',
      telefono: '0958739363'
    }
  ];
  nuevoProducto: any = {
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0
  };

  nuevoCliente: any = {
    nombre: '',
    apellido: '',
    email: '',
    telefono: ''
  };

  agregarProducto(): void {

  const producto = {
    producto_id: this.productos.length + 1,
    nombre: this.nuevoProducto.nombre,
    descripcion: this.nuevoProducto.descripcion,
    precio: this.nuevoProducto.precio,
    stock: this.nuevoProducto.stock
  };

  this.productos.push(producto);

  console.log(this.productos);

  this.nuevoProducto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0
  };
}

  agregarCliente(): void {
    this.clientes.push({
      cliente_id: (this.clientes?.length ?? 0) + 1,
      nombre: this.nuevoCliente.nombre,
      apellido: this.nuevoCliente.apellido,
      email: this.nuevoCliente.email,
      telefono: this.nuevoCliente.telefono
    });

    this.nuevoCliente = {
      nombre: '',
      apellido: '',
      email: '',
      telefono: ''
    };
  }
}

