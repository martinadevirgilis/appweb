# MOVIES APP

Una **Single Page Application (SPA)** moderna progettata per gli appassionati di cinema e serie TV. L'app funge da catalogo interattivo per esplorare titoli, consultare dettagli e gestire la propria libreria personale.

## Funzionalità Principali

* **Catalogo Dinamico:** Esplorazione dei titoli tramite griglia (`MovieGrid`) o tabella (`MovieTable`).
* **Wishlist:** Sistema di salvataggio dei film preferiti con feedback visivo istantaneo.
* **Tracking "Watched":** Contrassegna i contenuti già visti per tenere traccia della cronologia.
* **Dettagli Approfonditi:** Pagine dedicate con trama, cast, premi e navigazione per stagioni/episodi.
* **Area Privata:** Rotte protette per la gestione del profilo utente e della propria libreria.

## Tech Stack

* **Frontend:** React.js (Functional Components & Hooks).
* **Routing:** React Router.
* **Styling:** Tailwind CSS.
* **Autenticazione:** Auth0 (IdP).
* **Icone:** Lucide-react (SVG).
* **Data Source:** OMDb API.

## Architettura del Progetto

Il progetto segue una struttura modulare per garantire scalabilità:

* `/components`: Elementi UI riutilizzabili (Header, Footer, Card, FilterBar).
* `/context`: Gestione dello stato globale (Autenticazione, Wishlist).
* `/services`: Logica per le chiamate API asincrone.
* `/pages`: View principali (Dashboard, Details, About, NotFound).

## Setup Locale

1. **Clona la repo:**
```bash
git clone https://github.com/martinadevirgilis/appweb.git
```


2. **Installa le dipendenze:**
```bash
npm install
```


3. **Configura le variabili d'ambiente:**
Crea un file `.env` con le tue chiavi per **OMDb API** e **Auth0**.
4. **Avvia l'app:**
```bash
npm start
```