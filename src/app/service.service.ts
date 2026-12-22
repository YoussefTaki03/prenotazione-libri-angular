import { Injectable } from '@angular/core';
import { Entity1 } from './_models/entity1';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Entity2 } from './_models/entity2';
import { Entity3 } from './_models/entity3';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  /** Indirizzo del backend, preso da src/environments/environment.ts */
  private apiUrl = environment.apiUrl;
  lista_entity1: Entity1[] = [];
  constructor(private httpClient: HttpClient) {
    
    
  }

  //ricevo la lista delle entity1 dalla tabella entity1 del database tramite api di spring
  getLista_Entity1(): Observable<Entity1[]> {
    //faccio una richiesta get verso il server
    return this.httpClient.get<Entity1[]>(this.apiUrl + '/getAllEntity1');
  }

  //ricevo la lista delle entity2 dalla tabella entity2 del database tramite api di spring
  getListaEntity2(): Observable<Entity2[]> {
    //faccio una richiesta get verso il server
    return this.httpClient.get<Entity2[]>(this.apiUrl + '/getAllEntity2');
  }

    //ricevo una entity3 dalla tabella entity3 del database in base all'id che do come parametro di confronto tramite api di spring 
  getEntity3Item(id:string): Observable<Entity3>{
    if(id != undefined && id != null){
      //faccio una richiesta get verso il server
      return this.httpClient.get(this.apiUrl + '/getEntity3ById/' + id) as Observable<Entity3>;
    }
    //faccio una richiesta get verso il server
    return this.httpClient.get(this.apiUrl + '/getEntity3ById/-1') as Observable<Entity3>;
  }


  //ricevo una entity1 dalla tabella entity1 del database in base all'id che do come parametro di confronto tramite api di spring                                                                                                                                                                                                      
  getEntity1Item(id:  number): Observable<Entity1>{
    if(id != undefined && id != null){
      //faccio una richiesta get verso il server
      return this.httpClient.get(this.apiUrl + '/getEntity1ById/' + id) as Observable<Entity1>;
    }
    //faccio una richiesta get verso il server
    return this.httpClient.get(this.apiUrl + '/getEntity1ById/-1') as Observable<Entity1>;
  }


  //ricevo una entity2 dalla tabella entity2 del database in base all'id che do come parametro di confronto tramite api di spring       
  getEntity2Item(id:  number): Observable<Entity2>{
    //faccio una richiesta get verso il server
      return this.httpClient.get(this.apiUrl + '/getEntity2ById/' + id) as Observable<Entity2>;
  }

  
  //richiedo al database di eliminare una entity2 dalla tabella entity2  
  eliminaEntity2Item(id:number, callback: any): void{
    //faccio una richiesta post verso il server
    this.httpClient.post(this.apiUrl + '/eliminaEntity2/' + id, id

    ).subscribe({

      next: (response) => {

        console.log(response);

        callback();
      },
      error: (err) => {

        //genero un'alert nel caso di errore nella post con dentro l'errore.
        alert(JSON.stringify(err));
      }
    });
  }

  //richiedo al database di eliminare una entity1 dalla tabella entity1 del database in base all'id che do come parametro di confronto tramite api di spring  
  eliminaEntity1Item(id:number): void{
    //faccio una richiesta post verso il server
    this.httpClient.post(this.apiUrl + '/eliminaEntity1/' + id, id

    ).subscribe({

      next: (response) => {

        console.log(response);
      },
      error: (err) => {

        //genero un'alert nel caso di errore nella post con dentro l'errore.
        alert(JSON.stringify(err));
      }
    });
  }





  //richiedo al database di salvare una entity2 nella tabella entity2 del database

  salvaEntity2Item(prenotazione: Entity2, callback: any) {



    //faccio una richiesta post verso il server
    this.httpClient.post(this.apiUrl + '/salvaEntity2', prenotazione

    ).subscribe({

      next: (response) => {

        console.log(response);

        //attiva la funzione che mi fa navigare verso un'altra pagina
        callback();
      },
      error: (err) => {

        //genero un'alert con dentro l'errore nel caso di errore nella post.
        alert(JSON.stringify(err));
      }
    });

  }

  //richiedo al database di salvare una entity1 nella tabella entity1 del database 
  salvaEntity1Item(prenotazione: Entity1) {



    //faccio una richiesta post verso il server
    this.httpClient.post(this.apiUrl + '/salvaEntity1', prenotazione

    ).subscribe({

      next: (response) => {

        console.log(response);

      },
      error: (err) => {

        //genero un'alert con dentro l'errore nel caso di errore nella post.
        alert(JSON.stringify(err));
      }
    });

  }


  //richiedo al database di salvare una entity3 nella tabella entity3 del database 
  registraDati(entity: Entity3, callback: any){

    //faccio una richiesta post verso il server
    this.httpClient.post(this.apiUrl + '/registraEntity3', entity

    ).subscribe({

      next: (response) => {

        console.log(response);

        //attiva la funzione che mi fa navigare verso un'altra pagina
        callback();
      },
      error: (err) => {

        //genero un'alert con dentro l'errore nel caso di errore nella post.
        alert(JSON.stringify(err));
      }
    });
  }

  //richiedo al database di aggiornare una entity3 nella tabella entity3 del database 

  updateEntity3(entity: Entity3, callback: any){

    //faccio una richiesta post verso il server
    this.httpClient.post(this.apiUrl + '/updateEntity3', entity

    ).subscribe({

      next: (response) => {

        console.log(response);

        //attiva la funzione che mi fa navigare verso un'altra pagina
        callback();
      },
      error: (err) => {

        //genero un'alert con dentro l'errore nel caso di errore nella post.
        alert(JSON.stringify(err));
      }
    });
  }


  decrementaDisponibilitaEntity1(id: number){

    //faccio una richiesta post verso il server
    this.httpClient.post(this.apiUrl + '/decrementaDisponibilitaEntity1/' + id, id

    ).subscribe({

      next: (response) => {

        console.log(response);
      },
      error: (err) => {

        //genero un'alert nel caso di errore nella post con dentro l'errore.
        alert(JSON.stringify(err));
      }
    });
  }

  incrementaDisponibilitaEntity1(codice_libro: string){
    
    //faccio una richiesta post verso il server
    this.httpClient.post(this.apiUrl + '/incrementaDisponibilitaEntity1', codice_libro

    ).subscribe({

      next: (response) => {

        console.log(response);
      },
      error: (err) => {

        //genero un'alert nel caso di errore nella post con dentro l'errore.
        alert(JSON.stringify(err));
      }
    });
  }


}
