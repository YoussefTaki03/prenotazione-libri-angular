import { Component, inject, OnInit } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { ServiceService } from '../service.service';
import { Entity1 } from '../_models/entity1';
import { MatGridListModule } from '@angular/material/grid-list';
import { RouterModule } from '@angular/router';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { formatDate } from 'date-fns';

@Component({
  selector: 'app-lista-dati',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  templateUrl: './lista-dati.component.html',
  styleUrl: './lista-dati.component.css',
  imports: [
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatRadioModule,
    MatCardModule,
    ReactiveFormsModule,
    MatGridListModule,
    RouterModule,
    MatDatepickerModule
  ]
})
export class ListaDatiComponent implements OnInit {
 
  service: ServiceService = inject(ServiceService);
  lista_entity1: Entity1[] = [];
  //per questioni di tempo non ho avuto tempo di cambiare il nome dell'array itemsFiltered e cancellare lista_entity1 che non è necessaria
  itemsFiltered : Entity1[] = [];


  ngOnInit(): void {
    //dentro all'ngOnInit eseguo subito una richiesta al server e salvo tutte le entity1 presenti nella tabella entity1 del database dentro una lista di angular
    // nel componente che si occupa della stampa dei dati all'utente.
    //In questa situazione utilizzo l'ngOInit e non il costruttore dato che considero di base che i dati potrebbero subire variazioni nel tempo
    this.service.getLista_Entity1().subscribe(entity1 => {
      this.lista_entity1 = entity1;
      this.itemsFiltered = this.lista_entity1;
    });
    
  }



  onSubmit(): void {
    alert('Thanks!');
  }
}