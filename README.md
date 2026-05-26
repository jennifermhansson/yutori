# 14-olives

**Välkomna till vårt projekt!**

/ Andryan, Anna, Christoffer, Jennifer, Juri, Leo, Moises, Philip, Viktor

---

- [14-olives](#14-olives)
  - [Komma igång](#komma-igång)
    - [1. Klona repot](#1-klona-repot)
    - [2. Installera Docker (Obligatoriskt!)](#2-installera-docker-obligatoriskt)
        - [Windows/MacOS](#windowsmacos)
        - [Linux](#linux)
    - [3. Starta utvecklingsmiljön](#3-starta-utvecklingsmiljön)
    - [Dokumentation](#dokumentation)
    - [4. Stoppa utvecklingsmiljön](#4-stoppa-utvecklingsmiljön)
    - [5. Rensa allt (tar bort databasdata)](#5-rensa-allt-tar-bort-databasdata)
    - [6. Om Dockerfile eller docker-compose ändrats](#6-om-dockerfile-eller-docker-compose-ändrats)
  - [Arbetsflöde](#arbetsflöde)
    - [Branch-namngivning](#branch-namngivning)
    - [Commit-meddelanden](#commit-meddelanden)
    - [1. Skapa ny branch](#1-skapa-ny-branch)
    - [2. Skriva kod](#2-skriva-kod)
    - [3. Pusha din kod](#3-pusha-din-kod)
    - [4. Skapa Merge Request](#4-skapa-merge-request)

---

## Komma igång
### 1. Klona repot
Klona repot med SSH eller HTTPS

Obs! SSH kräver att du har lagt till en ssh-nyckel i ditt GitLabskonto.

SSH:
```bash
git clone git@git.chas-lab.dev:chas-challenge-2026/grupp-14/14-olives.git
cd 14-olives
```
HTTPS:
```bash
git clone https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives.git
cd 14-olives 
```

### 2. Installera Docker (Obligatoriskt!)
##### Windows/MacOS 
- Ladda ner [Docker Desktop](https://docs.docker.com/desktop/) och följ instruktionerna.

##### Linux 
- Installera [Docker Engine](https://docs.docker.com/engine/).

### 3. Starta utvecklingsmiljön 
```bash
cp .env.example .env
docker compose up
```
Kör med flaggan '-d' för att starta i bakgrunden:
```bash
docker compose up -d
docker compose logs -f          # se alla loggar
docker compose logs -f backend  # se loggar för backend
docker compose logs -f db       # se loggar för databas
docker compose logs -f frontend # se loggar för frontend
```
- Backend:      http://localhost:3000
- Frontend:     http://localhost:5173
- PostgreSQL:   localhost:5432

### Dokumentation

För fler och mer detaljerade instruktioner, se dokumentationen i `docs`-mappen:

- [Getting Started](docs/tutorials/getting-started.md)
- [Run in Docker](docs/how-to-guides/run-in-docker.md)
- [Configuration Reference](docs/reference/config.md)
- [API Reference](docs/reference/api.md)

### 4. Stoppa utvecklingsmiljön
```bash
docker compose down
```

### 5. Rensa allt (tar bort databasdata)
```bash
docker compose down -v
```

### 6. Om Dockerfile eller docker-compose ändrats
När någon av dessa filer ändrats så kör följande:
```bash
docker compose up --build
```

## Arbetsflöde
### Branch-namngivning
- feature/kort-beskrivning - ny funktionalitet
- fix/kort-beskrivning - buggfix
- chore/kort-beskrivning - underhåll
- docs/kort-beskrivning - dokumentation

- Exempel: feature/user-auth, fix/login-crash

### Commit-meddelanden
- feat: ny funktionalitet
- fix: buggfix
- chore: underhåll
- docs: dokumentation

- Exempel: git commit -m "feat: add user authentication"

### 1. Skapa ny branch
Innan du börjar koda se till att du har den senaste versionen av main. 

1. Gå till main
```bash
git checkout main 
```
2. Hämta senaste ändringar
```bash
git pull origin main
```
3. Skapa din nya branch
```bash
git branch <namn-på-branch>
git checkout <namn-på-branch>
```
3. (Alternativt)
```bash
git checkout -b <namn-på-branch>
```

### 2. Skriva kod 
Redigera filer i din editor. Ändringar syns direkt via hot reload.

### 3. Pusha din kod 
När du är klar med dina ändringar eller vill ha feedback:

```bash
git add .
git commit -m "Kort beskrivning"
git push -u origin <namn-på-branch>
```

### 4. Skapa Merge Request
1. Gå till webbsidan https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives
2. Klicka på knappen "Merge Request"
3. Välj en teammedlem som "Reviewer"
4. När pipelinen (CI/CD) lyser grönt och koden är godkänd kan den mergas i main.

Notera att pipeline ej är på plats ännu.

Tips för en härlig resa tillsammans:

* Hellre 10 små commits än 1 väldigt stor.
* Kör 'git pull origin main' ofta i din branch för att hålla dig synkad.
* .gitignore finns av en anledning. Använd den!


For more information read the [documentation](./docs/)