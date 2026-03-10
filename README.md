# 14-olives

Välkomna till projektet! 
Andryan, Anna, Christoffer, Jennifer, Juri, Leo, Moises, Philip, Viktor

## GitHub vs GitLab

Den stora skillnaden är att en Pull Request i GitHub heter Merge Request i GitLab.
GitHub Actions motsvaras av GitLab CI/CD (hanteras av Viktor/DevOps).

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

### 2. Skapa ny feature-branch

Innan du börjar koda se till att du har den senaste versionen av main. 
Gå aldrig direkt mot main!

```bash
# 1. Gå till main
git checkout main 

# 2. Hämta senaste ändringar
git pull origin main

# 3. Skapa din nya feature-branch
git branch [namn på branch/feature]
git checkout [namn på branch/feature]

Alternativt

git checkout -b [namn på branch/feature]
```

### Pusha din kod 

När du är klar med dina ändringar eller vill ha feedback:

```bash
git add .
git commit -m "Kort beskrivning"
git push -u origin [namn på branch/feature]
```

### Skapa Merge Request

1. Gå till webbsidan https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives
2. Klicka på knappen "Merge Request"
3. Välj en teammedlem som "Reviewer"
4. När pipelinen (CI/CD) lyser grönt och koden är godkänd kan den mergas i main.

Notera att pipeline ej är på plats ännu.

Tips för en härlig resa tillsammans:

* Hellre 10 små commits än 1 väldigt stor.
* Kör 'git pull origin main' ofta i din branch för att hålla dig synkad.
* .gitignore finns av en anledning. Använd den!
