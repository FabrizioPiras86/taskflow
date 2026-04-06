# TaskFlow

> Disponibile anche in [inglese](README.md)

Un piccolo task manager personale costruito con Spring Boot e React. I dati vengono tenuti in memoria — nessun database, nessuna persistenza tra un riavvio e l'altro.

## Stack

- **Backend**: Java 17, Spring Boot 3, Maven
- **Frontend**: React 18, Vite, Tailwind CSS, React Router

## Funzionalità

- Creazione, lettura, modifica ed eliminazione di task
- Filtri per stato e priorità
- Ricerca testuale su titolo e descrizione
- Cambio stato rapido dalla lista
- Dashboard con conteggi di riepilogo
- Dati di esempio caricati all'avvio

## Struttura del repository

```
taskflow/
├── backend/     # Applicazione Spring Boot
└── frontend/    # Applicazione React + Vite
```

## Avvio del progetto

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

L'API sarà disponibile su `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

L'interfaccia sarà disponibile su `http://localhost:5173`.

> **Nota**: i dati sono gestiti solo in memoria e vengono persi al riavvio del backend. I dati di esempio vengono ricaricati a ogni avvio.

## Principali endpoint REST

| Metodo | Endpoint | Descrizione |
|--------|----------|-------------|
| GET | `/api/tasks` | Lista task (parametri: `status`, `priority`, `search`, `sortBy`, `direction`) |
| GET | `/api/tasks/{id}` | Dettaglio task |
| POST | `/api/tasks` | Crea un task |
| PUT | `/api/tasks/{id}` | Aggiorna un task |
| DELETE | `/api/tasks/{id}` | Elimina un task |
| PATCH | `/api/tasks/{id}/status` | Aggiorna lo stato |
| GET | `/api/dashboard` | Statistiche per la dashboard |

## Schermate

- **Dashboard** — card di riepilogo e task recenti
- **Lista task** — tabella filtrabile e ordinabile con cambio stato inline
- **Dettaglio task** — vista completa con modifica ed eliminazione
- **Creazione / Modifica** — form con validazione lato client e server

## Possibili miglioramenti

- Persistenza con un database leggero (SQLite, H2)
- Indicatori di scadenza o task in ritardo
- Vista kanban con drag-and-drop
- Modalità scura
- Esportazione in CSV
