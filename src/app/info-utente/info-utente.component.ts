import { Component, inject } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceService } from '../service.service';
import { Entity3 } from '../_models/entity3';


@Component({
  selector: 'app-info-utente',
  templateUrl: './info-utente.component.html',
  styleUrl: './info-utente.component.css',
  standalone: true,
  imports: [
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatRadioModule,
    MatCardModule,
    ReactiveFormsModule
  ]
})
export class InfoUtenteComponent {
  private fb = inject(FormBuilder);
  addressForm = this.fb.group({
    nome: [null, Validators.required],
    cognome: [null, Validators.required],
    carta_identita: [null, Validators.required],
    email: [null, Validators.required],
  });

  route: ActivatedRoute = inject(ActivatedRoute);
  service: ServiceService = inject(ServiceService);
  entity3Item?: Entity3;

  constructor(private router: Router){

  }
  
  ngOnInit(): void {
    //appena entro in questa pagina vado ad estrarre i dati che mi servono dal database tramite l'id che mi viene dato nell'url per compilare i campi della form
     this.route.params.subscribe(params => {
       this.service.getEntity3Item(params['id']).subscribe(entity3 => {
        //Faccio un controllo nel caso in cui l'id non esista nel database per la ricerca e quindi ricevo un entita vuota.
         if(entity3 != null) {
          this.entity3Item = entity3;
         } else{
          this.router.navigate(['/prenotazione']);
          alert('id non trovato / problemi di ricerca')
         }

       });
     });
    }

  onSubmit(): void {
    
    let entity3: Entity3 = {
      id: 0,
      nome: this.addressForm.value.nome ? this.addressForm.value.nome : '',
      cognome: this.addressForm.value.cognome ? this.addressForm.value.cognome : '',
      carta_identita: this.addressForm.value.carta_identita ? this.addressForm.value.carta_identita : '',
      email: this.addressForm.value.email ? this.addressForm.value.email : '',
    }
    if(!this.addressForm.invalid){
        this.service.updateEntity3(entity3, this.router.navigate(['/prenotazione']));
    }
  }
}
