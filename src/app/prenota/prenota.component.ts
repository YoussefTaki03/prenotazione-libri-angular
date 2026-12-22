import { Component, inject, OnInit } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router } from '@angular/router';
import { Entity1 } from '../_models/entity1';
import { ServiceService } from '../service.service';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Entity2 } from '../_models/entity2';

@Component({
  selector: 'app-prenota',
  templateUrl: './prenota.component.html',
  styleUrl: './prenota.component.css',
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
export class PrenotaComponent implements OnInit {
  entity1Item?: Entity1;

  route: ActivatedRoute = inject(ActivatedRoute);
  service: ServiceService = inject(ServiceService);
  private fb = inject(FormBuilder);

  addressForm = this.fb.group({
    inizio_noleggio: [null, Validators.required],
    fine_noleggio: [null, Validators.required],
  });

  entity2?: Entity2;


  constructor(private router: Router){

  }
  

  ngOnInit(): void {
    //appena entro in questa pagina vado ad estrarre i dati che mi servono dal database tramite l'id che mi viene dato nell'url per compilare i campi della form
     this.route.params.subscribe(params => {
       this.service.getEntity1Item(params['id']).subscribe(entity1 => {
         if(entity1) {
          this.entity1Item = entity1;
         } else{
          //nel caso in cui il libro estratto tramite id non esiste nel database si viene reinderizzati di nuovo all'elenco dei libri
          this.router.navigate(['/lista-prenotazioni'])
        
         }
       });
     });

  }

  
  onSubmit(): void {
    //genero una entity2 da salvare nel database
    let entity2: Entity2 = {
      id: 0,
      libro_titolo: this.entity1Item?.titolo ? this.entity1Item.titolo : '',
      libro_codice: this.entity1Item?.codice ? this.entity1Item.codice : '',
      libro_autore: this.entity1Item?.autore ? this.entity1Item.autore : '',
      libro_genere: this.entity1Item?.genere ? this.entity1Item.genere : '',
      libro_prezzo_giornaliero: this.entity1Item?.prezzo_giornaliero ? this.entity1Item.prezzo_giornaliero : -1,
      giornata_inizio: this.addressForm.value.inizio_noleggio ? this.addressForm.value.inizio_noleggio : new Date("1800-07-05"),
      giornata_fine: this.addressForm.value.fine_noleggio ? this.addressForm.value.fine_noleggio : new Date("1800-07-05"),
      costo_totale: -2,
      codice_alfanumerico: 'da calcolare',
      libro_disponibilita: this.entity1Item?.disponibilita ? this.entity1Item.disponibilita - 1 : -1,
      libro_fotoUrl : this.entity1Item?.fotoUrl ? this.entity1Item.fotoUrl : '',
    }

    //se i campi della form sono rispettati procedo al salvataggio della entity2 e al reinderizzamento verso un'altra pagina
    if(this.entity1Item && entity2 && !this.addressForm.invalid && this.entity1Item.disponibilita > 0){
      this.entity2 = entity2;
      //Una volta prenotato la card che contiene le informazioni di prenotazione deve essere altrettanto
      //rimossa. Nel caso in cui la prenotazione venga annullata
      if(this.entity1Item.disponibilita == 1){
        this.service.eliminaEntity1Item(this.entity1Item?.id);
      }else{
        this.service.decrementaDisponibilitaEntity1(this.entity1Item?.id);
      }
      
      this.service.salvaEntity2Item(this.entity2, () => this.router.navigate(['/lista-prenotazioni']));
    }else{
      //in caso di errore stampo una alert
      if(this.entity1Item && this.entity1Item.disponibilita> 0){
        alert("Errore nella prenotazione!");
      }else{
        alert("NON CI SONO PIU' COPIE DISPONIBILI");
      }
      
    }
      
    

 
    
  }
}
