import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatTableModule, MatTable } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { ListaPrenotazioniDataSource } from './lista-prenotazioni-datasource';
import { Entity2 } from '../_models/entity2';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-lista-prenotazioni',
  templateUrl: './lista-prenotazioni.component.html',
  styleUrl: './lista-prenotazioni.component.css',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, RouterModule]
})
export class ListaPrenotazioniComponent implements AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<Entity2>;
  dataSource = new ListaPrenotazioniDataSource();

  /** Colonne che verranno stampate */
  displayedColumns = ['id', 'libro_titolo', 'annulla_prenotazione', 'libro_codice', 'libro_autore', 'libro_genere', 'libro_prezzo_giornaliero', 'giornata_inizio', 'giornata_fine', 'costo_totale', 'codice_alfanumerico'];

  constructor(private router: Router){ 

  }
  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.table.dataSource = this.dataSource;
  }


  
}
