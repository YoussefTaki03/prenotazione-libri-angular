# Prenotazione libri - frontend Angular

Applicazione per noleggiare libri: registrazione dell'utente, catalogo, prenotazione,
lista delle prenotazioni e annullamento. I dati arrivano dal backend Spring Boot
del progetto `03-SpringBoot-Prenotazioni-Esame`.

## Cosa fa

| Pagina | Indirizzo | Cosa fa |
|---|---|---|
| Registrazione | `/login` | Nome, cognome, carta d'identità, email. Crea l'utente |
| Catalogo | `/prenotazione` | Lista dei libri presi dal database, con foto, autore, prezzo |
| Prenota | `/prenota/:id` | Sceglie le due date, calcola il costo e salva la prenotazione |
| Le mie prenotazioni | `/lista-prenotazioni` | Tabella delle prenotazioni, con il codice di noleggio |
| Annulla | `/annulla-prenotazione/:id` | Cancella una prenotazione e rimette il libro disponibile |
| Info utente | `/info-utente/:id` | Dati dell'utente, modificabili |

## Requisiti

- Node.js 18 o superiore
- Il backend del progetto `03-SpringBoot-Prenotazioni-Esame` avviato

## Come si avvia

1. Avvia prima il backend (vedi il suo README). Deve rispondere su `http://localhost:8080`.
2. Poi il frontend:

```bash
npm install
npm start
```

Apri http://localhost:4200

Se la porta è occupata, Angular propone un'altra porta: va bene.

## Dove si cambia l'indirizzo del backend

In un solo file: `src/environments/environment.ts`

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/v1'
};
```

L'indirizzo del backend sta in un file solo: `src/environments/environment.ts`.

## Struttura

| Cartella / file | Cosa fa |
|---|---|
| `src/app/login/` | Registrazione utente |
| `src/app/lista-dati/` | Catalogo dei libri |
| `src/app/prenota/` | Form di prenotazione con le date |
| `src/app/lista-prenotazioni/` | Tabella delle prenotazioni |
| `src/app/annulla-prenotazione/` | Annullamento |
| `src/app/info-utente/` | Dati utente |
| `src/app/service.service.ts` | Tutte le chiamate HTTP al backend |
| `src/app/_models/` | I tipi dei dati (Entity1, Entity2, Entity3) |

## Build per la pubblicazione

```bash
npm run build
```

I file finiscono in `dist/simulazione-esame/browser`.
