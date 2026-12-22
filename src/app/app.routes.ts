import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ListaPrenotazioniComponent } from './lista-prenotazioni/lista-prenotazioni.component';
import { PrenotaComponent } from './prenota/prenota.component';
import { AnnullaPrenotazioneComponent } from './annulla-prenotazione/annulla-prenotazione.component';
import { ListaDatiComponent } from './lista-dati/lista-dati.component';
import { InfoUtenteComponent } from './info-utente/info-utente.component';
export const routes: Routes = [
     {path: '', pathMatch: 'full', redirectTo: '/login'},
     {path: 'login', component: LoginComponent},
     {path: 'prenotazione', component: ListaDatiComponent},
     {path: 'lista-prenotazioni', component: ListaPrenotazioniComponent},
     {path: 'prenota/:id', component: PrenotaComponent},
     {path: 'annulla-prenotazione/:id', component: AnnullaPrenotazioneComponent},
     {path: 'info-utente/:id', component: InfoUtenteComponent},
];
