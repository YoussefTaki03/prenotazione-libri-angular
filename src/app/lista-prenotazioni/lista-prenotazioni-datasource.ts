import { DataSource } from '@angular/cdk/collections';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { map } from 'rxjs/operators';
import { Observable, of as observableOf, merge } from 'rxjs';
import { Entity2 } from '../_models/entity2';
import { ServiceService } from '../service.service';
import { inject } from '@angular/core';


export class ListaPrenotazioniDataSource extends DataSource<Entity2> {
  data: Entity2[] = [];
  paginator: MatPaginator | undefined;
  sort: MatSort | undefined;

  service: ServiceService = inject (ServiceService);
  constructor() {
    super();
  }
 
  
  connect(): Observable<Entity2[]> {
    //ritorno una lista di entity2 non observable che si occuperà lo schematic table di gestire ed eseguire la stampa nella pagina
      return this.service.getListaEntity2();
  }

  disconnect(): void {}

}