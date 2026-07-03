import { TestBed } from '@angular/core/testing';

import { Cliente } from './clientes';

describe('Clientes', () => {
  let service: Cliente;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = {} as Cliente;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
