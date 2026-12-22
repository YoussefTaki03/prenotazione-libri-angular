import { Component, inject } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { ServiceService } from '../service.service';
import { Entity3 } from '../_models/entity3';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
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
export class LoginComponent {

  service: ServiceService = inject(ServiceService);
  constructor( private router: Router){

  }
  datiRegistrazione?: Entity3;
  private fb = inject(FormBuilder);
  addressForm = this.fb.group({
    nome: [null, Validators.required],
    cognome: [null, Validators.required],
    email: [null, Validators.required],
    carta: [null, Validators.required],
   });

   onSubmit(): void {
    //riempo un oggetto con i dati di registrazione da inviare successivamente al server
    this.datiRegistrazione={
      id:0,
      nome: this.addressForm.value.nome ? this.addressForm.value.nome : '',
      cognome: this.addressForm.value.cognome ? this.addressForm.value.cognome : '',
      email: this.addressForm.value.email ? this.addressForm.value.email : '',
      carta_identita: this.addressForm.value.carta ? this.addressForm.value.carta : '',
    }

    //se la form ha i campi inseriti correttamente viene eseguita la reinderizzazione verso un'altra pagina e viene eseguito il salvataggio da parte del service dei dati nel database
    if(!this.addressForm.invalid && this.datiRegistrazione){
      this.service.registraDati(this.datiRegistrazione, () =>this.router.navigate(['/prenotazione'] ));
    }else{
      //nel caso di errata compilazione della form viene stampato un alert di errore
      alert("Dati inseriti invalidi");
    }
  }
}
