import { Component, inject, OnInit } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceService } from '../service.service';
import { Entity2 } from '../_models/entity2';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { differenceInDays } from 'date-fns';
import { Entity1 } from '../_models/entity1';

@Component({
  selector: 'app-annulla-prenotazione',
  templateUrl: './annulla-prenotazione.component.html',
  styleUrl: './annulla-prenotazione.component.css',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatRadioModule,
    MatCardModule,
    ReactiveFormsModule,
    MatDatepickerModule
  ]
})
export class AnnullaPrenotazioneComponent  implements OnInit {
  Entity2Item?: Entity2;
  GiornoPrenotazione: Date = new Date();
  DifferenzaGiorni: number = 0;
  
  route: ActivatedRoute = inject(ActivatedRoute);
  service: ServiceService = inject(ServiceService);
  private fb = inject(FormBuilder);
  //rimuovo i validatori della form in quanto utilizzerò sempre la compilazione automatica
  addressForm = this.fb.group({
  });
  selectedValue: string= "";

  

  constructor(private router: Router){

  }
  


  ngOnInit(): void {
      //appena entro in questa pagina vado ad estrarre i dati che mi servono dal database tramite l'id che mi viene dato nell'url per compilare i campi della form
     this.route.params.subscribe(params => {
       this.service.getEntity2Item(params['id']).subscribe(entity2 => {
         if(entity2) {
          this.Entity2Item = entity2;
         } else{
          this.router.navigate(['/prenotazione'])
          alert('id non trovato / problemi di ricerca');
         }
       });
     });

  }

  
  onSubmit(): void {
  
    
    let today = new Date();
    let twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(today.getDate() - 2);
    //se la prenotazione ha una data che è 48 (in questo caso criterio scelto da me) ore dopo la data odierna allora si procede all'eliminazione della prenotazione altrimenti viene stampato un alert
    if(this.Entity2Item && !this.addressForm.invalid){
      this.GiornoPrenotazione = this.Entity2Item.giornata_inizio;
      this.calculateDateDifference();
      if(this.DifferenzaGiorni < 2){
        alert("IL NOLEGGIO PUO' ESSERE ANNULLATO SOLO 48 PRIMA DEL NOLEGGIO")
      }else{


        let entity1: Entity1 = {
          id: this.Entity2Item.id,
          titolo: this.Entity2Item.libro_titolo,
          codice: this.Entity2Item.libro_codice,
          autore: this.Entity2Item.libro_autore,
          genere: this.Entity2Item.libro_genere,
          prezzo_giornaliero: this.Entity2Item.libro_prezzo_giornaliero,
          disponibilita: this.Entity2Item.libro_disponibilita,
          fotoUrl: this.Entity2Item.libro_fotoUrl
          
        }
        if(this.Entity2Item && this.Entity2Item.libro_disponibilita == 0){
          this.service.salvaEntity1Item(entity1);
        }else{
          this.service.incrementaDisponibilitaEntity1(entity1.codice);
        }
        this.service.eliminaEntity2Item(this.Entity2Item.id, () => this.router.navigate(['/prenotazione']) )
      }
    }

    
  }

  //calcolo la differenza di giorni
  calculateDateDifference() {
    const date1Obj = new Date(this.GiornoPrenotazione);
    const date2Obj = new Date();
    this.DifferenzaGiorni = differenceInDays(date1Obj,date2Obj);
  }
}
