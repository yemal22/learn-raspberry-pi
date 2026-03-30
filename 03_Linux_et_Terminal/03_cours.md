# Module 3 : Linux et Terminal

## Table des matières

1. [Introduction à Linux](#1-introduction-à-linux)
2. [Le terminal et le shell](#2-le-terminal-et-le-shell)
3. [Navigation dans le système de fichiers](#3-navigation-dans-le-système-de-fichiers)
4. [Manipulation des fichiers et dossiers](#4-manipulation-des-fichiers-et-dossiers)
5. [Visualisation et édition de fichiers](#5-visualisation-et-édition-de-fichiers)
6. [Permissions et propriétés](#6-permissions-et-propriétés)
7. [Gestion des utilisateurs](#7-gestion-des-utilisateurs)
8. [Gestion des processus](#8-gestion-des-processus)
9. [Gestion des paquets avec APT](#9-gestion-des-paquets-avec-apt)
10. [Redirections et pipes](#10-redirections-et-pipes)
11. [Recherche de fichiers et contenu](#11-recherche-de-fichiers-et-contenu)
12. [Variables d'environnement](#12-variables-denvironnement)
13. [Scripts Bash](#13-scripts-bash)
14. [Tâches planifiées avec Cron](#14-tâches-planifiées-avec-cron)
15. [Services avec Systemd](#15-services-avec-systemd)
16. [Commandes réseau](#16-commandes-réseau)
17. [Archivage et compression](#17-archivage-et-compression)
18. [Exercices pratiques](#18-exercices-pratiques)

---

## 1. Introduction à Linux

### Qu'est-ce que Linux ?

Linux est un **système d'exploitation** open source créé par Linus Torvalds en 1991. Plus précisément, Linux désigne le **noyau** (kernel) du système, qui est le coeur gérant le matériel et les ressources.

```
┌─────────────────────────────────────────┐
│           Applications                   │
│    (Firefox, Python, LibreOffice...)    │
├─────────────────────────────────────────┤
│              Shell                       │
│         (Bash, Zsh, Fish...)            │
├─────────────────────────────────────────┤
│          Noyau Linux                     │
│  (Gestion mémoire, processus, E/S...)   │
├─────────────────────────────────────────┤
│            Matériel                      │
│    (CPU, RAM, Disque, GPIO...)          │
└─────────────────────────────────────────┘
```

### Raspberry Pi OS

Raspberry Pi OS (anciennement Raspbian) est basé sur **Debian**, l'une des distributions Linux les plus stables et populaires. Les commandes que nous allons apprendre fonctionnent sur :

- Raspberry Pi OS
- Debian
- Ubuntu
- Linux Mint
- Et la plupart des distributions Linux

### Pourquoi apprendre le terminal ?

| Interface graphique | Terminal |
|---------------------|----------|
| Intuitive pour débuter | Puissant et rapide |
| Limitée en options | Contrôle total |
| Consomme des ressources | Léger |
| Difficile à automatiser | Facilement scriptable |
| Actions une par une | Actions en lot |

Sur un Raspberry Pi, le terminal est particulièrement important car :
- L'accès SSH se fait en ligne de commande
- Les projets headless n'ont pas d'écran
- L'automatisation requiert des scripts
- De nombreux tutoriels utilisent le terminal

---

## 2. Le terminal et le shell

### Ouvrir un terminal

**Sur Raspberry Pi OS Desktop :**
- Cliquez sur l'icône du terminal dans la barre des tâches
- Ou menu → Accessoires → Terminal
- Raccourci : `Ctrl + Alt + T`

**Via SSH :**
```bash
ssh pi@raspberrypi.local
# ou
ssh pi@192.168.1.XX
```

### L'invite de commandes (prompt)

Quand vous ouvrez un terminal, vous voyez quelque chose comme :

```
pi@raspberrypi:~ $
```

Décomposons :
- `pi` : nom de l'utilisateur actuel
- `@` : séparateur
- `raspberrypi` : nom de la machine (hostname)
- `:` : séparateur
- `~` : répertoire actuel (~ = dossier personnel)
- `$` : utilisateur normal (# pour root)

### Le shell Bash

**Bash** (Bourne Again Shell) est l'interpréteur de commandes par défaut. C'est lui qui :
- Affiche le prompt
- Lit vos commandes
- Les interprète
- Lance les programmes correspondants
- Affiche les résultats

### Anatomie d'une commande

```bash
commande -options arguments
```

Exemple :
```bash
ls -la /home/pi
│   │   └── argument (le chemin à lister)
│   └── options (-l = détaillé, -a = tout afficher)
└── commande (lister les fichiers)
```

### Raccourcis clavier essentiels

| Raccourci | Action |
|-----------|--------|
| `Tab` | Auto-complétion |
| `Tab Tab` | Liste toutes les possibilités |
| `↑` / `↓` | Historique des commandes |
| `Ctrl + C` | Interrompre la commande en cours |
| `Ctrl + D` | Fermer le terminal / Fin de saisie |
| `Ctrl + L` | Effacer l'écran (comme `clear`) |
| `Ctrl + A` | Aller au début de la ligne |
| `Ctrl + E` | Aller à la fin de la ligne |
| `Ctrl + U` | Effacer du curseur au début |
| `Ctrl + K` | Effacer du curseur à la fin |
| `Ctrl + W` | Effacer le mot précédent |
| `Ctrl + R` | Rechercher dans l'historique |
| `Ctrl + Z` | Suspendre le processus |

### L'historique des commandes

```bash
# Voir l'historique complet
history

# Voir les 20 dernières commandes
history 20

# Répéter la dernière commande
!!

# Répéter la commande numéro 42
!42

# Répéter la dernière commande commençant par "sudo"
!sudo

# Recherche interactive
Ctrl + R puis tapez votre recherche
```

---

## 3. Navigation dans le système de fichiers

### Structure du système de fichiers Linux

Linux organise tout dans une arborescence unique partant de `/` (la racine) :

```
/
├── bin/        → Binaires essentiels (ls, cp, mv...)
├── boot/       → Fichiers de démarrage (kernel, config.txt)
├── dev/        → Périphériques (disques, GPIO, caméra...)
├── etc/        → Configuration système
├── home/       → Dossiers personnels des utilisateurs
│   └── pi/     → Dossier de l'utilisateur pi
├── lib/        → Bibliothèques partagées
├── media/      → Points de montage automatiques (clés USB)
├── mnt/        → Points de montage manuels
├── opt/        → Logiciels optionnels
├── proc/       → Informations sur les processus (virtuel)
├── root/       → Dossier personnel de root
├── run/        → Données d'exécution
├── sbin/       → Binaires système (admin)
├── srv/        → Données des services
├── sys/        → Informations système (virtuel)
├── tmp/        → Fichiers temporaires
├── usr/        → Programmes et données utilisateur
│   ├── bin/    → Binaires utilisateur
│   ├── lib/    → Bibliothèques
│   └── share/  → Données partagées
└── var/        → Données variables (logs, cache...)
    └── log/    → Fichiers de log
```

### Chemins absolus et relatifs

**Chemin absolu** : commence par `/`, part de la racine
```bash
/home/pi/Documents/projet/script.py
```

**Chemin relatif** : part du répertoire courant
```bash
Documents/projet/script.py
# Si on est dans /home/pi
```

**Raccourcis de chemins :**
| Symbole | Signification |
|---------|---------------|
| `/` | Racine du système |
| `~` | Dossier personnel (/home/pi) |
| `.` | Répertoire courant |
| `..` | Répertoire parent |
| `-` | Répertoire précédent |

### Commandes de navigation

#### pwd - Afficher le répertoire courant

```bash
pwd
# /home/pi
```

**pwd** = Print Working Directory

#### cd - Changer de répertoire

```bash
# Aller dans un dossier
cd Documents

# Aller dans un chemin absolu
cd /var/log

# Remonter d'un niveau
cd ..

# Remonter de deux niveaux
cd ../..

# Retourner au dossier personnel
cd
# ou
cd ~

# Retourner au répertoire précédent
cd -

# Aller dans un dossier avec espaces
cd "Mon Dossier"
# ou
cd Mon\ Dossier
```

#### ls - Lister les fichiers

```bash
# Liste basique
ls

# Liste détaillée
ls -l

# Afficher les fichiers cachés (commençant par .)
ls -a

# Combinaison courante
ls -la

# Taille en format lisible
ls -lh

# Trier par date (récent en premier)
ls -lt

# Trier par taille
ls -lS

# Affichage récursif
ls -R

# Lister un dossier spécifique
ls -la /etc

# Utiliser des patterns (wildcards)
ls *.py        # Tous les fichiers .py
ls image*.jpg  # image1.jpg, image2.jpg...
ls ???.txt     # abc.txt (exactement 3 caractères)
```

**Comprendre la sortie de `ls -l` :**

```
-rw-r--r-- 1 pi pi 4096 Mar 15 10:30 fichier.txt
│├──┬───┤  │ │  │  │    │            │
││  │   │  │ │  │  │    │            └── nom
││  │   │  │ │  │  │    └── date modification
││  │   │  │ │  │  └── taille en octets
││  │   │  │ │  └── groupe propriétaire
││  │   │  │ └── utilisateur propriétaire
││  │   │  └── nombre de liens
││  │   └── permissions autres
││  └── permissions groupe
│└── permissions propriétaire
└── type (- fichier, d dossier, l lien)
```

#### tree - Afficher l'arborescence

```bash
# Installer tree
sudo apt install tree

# Afficher l'arborescence
tree

# Limiter la profondeur
tree -L 2

# Afficher les fichiers cachés
tree -a

# N'afficher que les dossiers
tree -d
```

---

## 4. Manipulation des fichiers et dossiers

### Créer des fichiers et dossiers

#### touch - Créer un fichier vide

```bash
# Créer un fichier
touch nouveau_fichier.txt

# Créer plusieurs fichiers
touch fichier1.txt fichier2.txt fichier3.txt

# Mettre à jour la date de modification
touch fichier_existant.txt
```

#### mkdir - Créer un dossier

```bash
# Créer un dossier
mkdir mon_projet

# Créer des dossiers imbriqués
mkdir -p projet/src/modules

# Créer plusieurs dossiers
mkdir dossier1 dossier2 dossier3
```

### Copier

#### cp - Copier fichiers et dossiers

```bash
# Copier un fichier
cp source.txt destination.txt

# Copier dans un dossier
cp fichier.txt /chemin/destination/

# Copier et renommer
cp fichier.txt /chemin/nouveau_nom.txt

# Copier un dossier (récursif)
cp -r dossier_source dossier_destination

# Copier en préservant les attributs
cp -a source destination

# Copier avec confirmation (écrasement)
cp -i source.txt destination.txt

# Copier avec verbose
cp -v source.txt destination.txt

# Copier plusieurs fichiers dans un dossier
cp fichier1.txt fichier2.txt /destination/
```

### Déplacer et renommer

#### mv - Déplacer/renommer

```bash
# Renommer un fichier
mv ancien_nom.txt nouveau_nom.txt

# Déplacer un fichier
mv fichier.txt /nouveau/chemin/

# Déplacer et renommer
mv fichier.txt /nouveau/chemin/nouveau_nom.txt

# Déplacer un dossier
mv dossier /nouveau/chemin/

# Déplacer plusieurs fichiers
mv *.txt /destination/

# Avec confirmation avant écrasement
mv -i source destination

# Sans confirmation (forcer)
mv -f source destination
```

### Supprimer

#### rm - Supprimer fichiers

```bash
# Supprimer un fichier
rm fichier.txt

# Supprimer plusieurs fichiers
rm fichier1.txt fichier2.txt

# Supprimer avec confirmation
rm -i fichier.txt

# Supprimer un dossier vide
rmdir dossier_vide

# Supprimer un dossier et son contenu
rm -r dossier

# Forcer la suppression (ATTENTION !)
rm -rf dossier

# Supprimer les fichiers .tmp
rm *.tmp
```

**ATTENTION : `rm` est irréversible !** Il n'y a pas de corbeille en ligne de commande.

```bash
# Astuce : créer un alias de sécurité
alias rm='rm -i'
```

### Liens

#### ln - Créer des liens

```bash
# Lien symbolique (raccourci)
ln -s /chemin/original /chemin/lien

# Exemple pratique
ln -s /home/pi/projets/script.py /usr/local/bin/monscript

# Lien dur (même inode)
ln fichier_original fichier_lien
```

**Différences :**
- **Lien symbolique** : pointe vers un chemin, peut traverser les systèmes de fichiers
- **Lien dur** : pointe vers les mêmes données, même partition uniquement

---

## 5. Visualisation et édition de fichiers

### Visualiser le contenu

#### cat - Afficher tout le fichier

```bash
# Afficher un fichier
cat fichier.txt

# Afficher avec numéros de ligne
cat -n fichier.txt

# Concaténer plusieurs fichiers
cat fichier1.txt fichier2.txt

# Créer un fichier avec cat
cat > nouveau.txt << EOF
Ligne 1
Ligne 2
EOF
```

#### less - Pagination

```bash
# Parcourir un fichier
less fichier.txt
```

**Navigation dans less :**
| Touche | Action |
|--------|--------|
| `Espace` / `f` | Page suivante |
| `b` | Page précédente |
| `↑` / `↓` | Ligne par ligne |
| `g` | Début du fichier |
| `G` | Fin du fichier |
| `/motif` | Rechercher |
| `n` | Occurrence suivante |
| `N` | Occurrence précédente |
| `q` | Quitter |

#### head et tail - Début et fin

```bash
# Premières 10 lignes (défaut)
head fichier.txt

# Premières 20 lignes
head -n 20 fichier.txt

# Dernières 10 lignes
tail fichier.txt

# Dernières 50 lignes
tail -n 50 fichier.txt

# Suivre un fichier en temps réel (logs)
tail -f /var/log/syslog

# Suivre plusieurs fichiers
tail -f fichier1.log fichier2.log
```

### Éditer avec nano

**nano** est l'éditeur le plus simple pour débuter :

```bash
# Ouvrir/créer un fichier
nano fichier.txt
```

**Raccourcis nano** (^ = Ctrl) :

| Raccourci | Action |
|-----------|--------|
| `Ctrl + O` | Sauvegarder |
| `Ctrl + X` | Quitter |
| `Ctrl + K` | Couper la ligne |
| `Ctrl + U` | Coller |
| `Ctrl + W` | Rechercher |
| `Ctrl + \` | Rechercher et remplacer |
| `Ctrl + G` | Aide |
| `Ctrl + C` | Position du curseur |
| `Alt + A` | Sélectionner |

### Éditer avec vim

**vim** est plus puissant mais a une courbe d'apprentissage :

```bash
# Ouvrir un fichier
vim fichier.txt
```

**Modes de vim :**
- **Normal** (par défaut) : navigation et commandes
- **Insertion** (`i`) : saisie de texte
- **Visuel** (`v`) : sélection
- **Commande** (`:`) : commandes avancées

**Commandes essentielles :**

```vim
# Sauvegarder et quitter
:wq

# Quitter sans sauvegarder
:q!

# Sauvegarder
:w

# Passer en mode insertion
i

# Revenir en mode normal
Echap

# Supprimer une ligne
dd

# Copier une ligne
yy

# Coller
p

# Annuler
u

# Rechercher
/motif

# Aller à la ligne 42
:42
```

---

## 6. Permissions et propriétés

### Comprendre les permissions

Chaque fichier/dossier a trois niveaux de permissions :
- **u** (user) : propriétaire
- **g** (group) : groupe
- **o** (others) : autres

Et trois types de permissions :
- **r** (read) : lecture (4)
- **w** (write) : écriture (2)
- **x** (execute) : exécution (1)

```
-rwxr-xr--
 │││ │││ │││
 │││ │││ └┴┴── autres : r-- (lecture seule) = 4
 │││ └┴┴────── groupe : r-x (lecture + exécution) = 5
 └┴┴────────── propriétaire : rwx (tous les droits) = 7

En notation numérique : 754
```

### chmod - Modifier les permissions

**Notation symbolique :**

```bash
# Ajouter exécution au propriétaire
chmod u+x script.sh

# Retirer écriture au groupe
chmod g-w fichier.txt

# Définir les permissions exactes
chmod u=rwx,g=rx,o=r fichier.txt

# Tous les utilisateurs
chmod a+r fichier.txt
```

**Notation numérique :**

```bash
# rwxr-xr-x (755) - script exécutable
chmod 755 script.sh

# rw-r--r-- (644) - fichier normal
chmod 644 fichier.txt

# rwx------ (700) - privé
chmod 700 script_prive.sh

# rw------- (600) - fichier sensible (clés SSH)
chmod 600 ~/.ssh/id_rsa
```

**Récursif sur un dossier :**

```bash
chmod -R 755 dossier/
```

### chown - Changer le propriétaire

```bash
# Changer le propriétaire
sudo chown nouveau_proprio fichier.txt

# Changer propriétaire et groupe
sudo chown proprio:groupe fichier.txt

# Récursif
sudo chown -R pi:pi /home/pi/projet
```

### chgrp - Changer le groupe

```bash
# Changer le groupe
sudo chgrp nouveau_groupe fichier.txt
```

### Permissions spéciales

```bash
# SUID - exécution avec les droits du propriétaire
chmod u+s executable

# SGID - héritage du groupe pour les nouveaux fichiers
chmod g+s dossier

# Sticky bit - seul le propriétaire peut supprimer
chmod +t dossier_partage
```

---

## 7. Gestion des utilisateurs

### Informations utilisateur

```bash
# Utilisateur actuel
whoami

# ID utilisateur et groupes
id

# Groupes de l'utilisateur actuel
groups

# Utilisateurs connectés
who
# ou
w
```

### Créer et gérer des utilisateurs

```bash
# Créer un utilisateur
sudo adduser nouvel_utilisateur

# Supprimer un utilisateur
sudo deluser utilisateur

# Supprimer avec le dossier personnel
sudo deluser --remove-home utilisateur

# Changer de mot de passe
passwd

# Changer le mot de passe d'un autre utilisateur
sudo passwd autre_utilisateur
```

### Groupes

```bash
# Créer un groupe
sudo addgroup nouveau_groupe

# Ajouter un utilisateur à un groupe
sudo usermod -aG groupe utilisateur

# Exemple : ajouter pi au groupe gpio
sudo usermod -aG gpio pi

# Supprimer un groupe
sudo delgroup groupe
```

### sudo - Exécuter en tant que root

```bash
# Exécuter une commande en root
sudo commande

# Ouvrir un shell root
sudo -i
# ou
sudo su

# Éditer un fichier système
sudo nano /etc/hosts

# Exécuter en tant qu'autre utilisateur
sudo -u autre_user commande
```

### Le fichier sudoers

```bash
# Éditer avec visudo (vérifie la syntaxe)
sudo visudo

# Format : utilisateur hôte=(utilisateur_cible) commandes
# Exemple permettant à pi d'exécuter tout sans mot de passe :
pi ALL=(ALL) NOPASSWD: ALL
```

---

## 8. Gestion des processus

### Visualiser les processus

#### ps - Liste des processus

```bash
# Processus de l'utilisateur actuel
ps

# Tous les processus (format simple)
ps aux

# Tous les processus (format détaillé)
ps -ef

# Processus avec arborescence
ps axjf

# Chercher un processus spécifique
ps aux | grep python
```

**Colonnes de `ps aux` :**
- USER : propriétaire
- PID : identifiant du processus
- %CPU : utilisation CPU
- %MEM : utilisation mémoire
- COMMAND : commande

#### top / htop - Moniteur temps réel

```bash
# top (inclus par défaut)
top

# htop (plus convivial, à installer)
sudo apt install htop
htop
```

**Raccourcis top :**
| Touche | Action |
|--------|--------|
| `q` | Quitter |
| `k` | Tuer un processus (entrer PID) |
| `M` | Trier par mémoire |
| `P` | Trier par CPU |
| `h` | Aide |

### Contrôler les processus

#### Arrière-plan et premier plan

```bash
# Lancer en arrière-plan
python script.py &

# Suspendre le processus actuel
Ctrl + Z

# Reprendre en arrière-plan
bg

# Reprendre en premier plan
fg

# Lister les jobs
jobs

# Reprendre un job spécifique
fg %1
```

#### kill - Terminer un processus

```bash
# Terminer proprement (SIGTERM)
kill PID

# Forcer la terminaison (SIGKILL)
kill -9 PID

# Tuer par nom
killall nom_programme
pkill nom_pattern

# Exemples
kill 1234
killall python
pkill -f "python script.py"
```

**Signaux courants :**
| Signal | Numéro | Action |
|--------|--------|--------|
| SIGTERM | 15 | Terminer proprement |
| SIGKILL | 9 | Forcer l'arrêt |
| SIGSTOP | 19 | Suspendre |
| SIGCONT | 18 | Reprendre |
| SIGHUP | 1 | Recharger |

### Priorité des processus

```bash
# Lancer avec priorité basse (nice = 10)
nice -n 10 commande_longue

# Changer la priorité d'un processus existant
renice -n 5 -p PID

# Valeurs : -20 (haute priorité) à 19 (basse priorité)
```

### nohup - Détacher du terminal

```bash
# Continuer après déconnexion
nohup python script.py &

# Rediriger la sortie
nohup python script.py > output.log 2>&1 &
```

---

## 9. Gestion des paquets avec APT

### Mettre à jour le système

```bash
# Mettre à jour la liste des paquets
sudo apt update

# Mettre à jour les paquets installés
sudo apt upgrade

# Mise à jour complète (peut supprimer des paquets)
sudo apt full-upgrade

# Tout en une commande
sudo apt update && sudo apt upgrade -y
```

### Installer des paquets

```bash
# Installer un paquet
sudo apt install nom_paquet

# Installer plusieurs paquets
sudo apt install paquet1 paquet2 paquet3

# Installer sans confirmation
sudo apt install -y paquet

# Réinstaller un paquet
sudo apt install --reinstall paquet
```

### Supprimer des paquets

```bash
# Supprimer un paquet
sudo apt remove paquet

# Supprimer avec les fichiers de configuration
sudo apt purge paquet

# Supprimer les dépendances inutiles
sudo apt autoremove

# Nettoyer le cache
sudo apt clean
sudo apt autoclean
```

### Rechercher des paquets

```bash
# Rechercher un paquet
apt search motclé

# Afficher les informations d'un paquet
apt show paquet

# Lister les paquets installés
apt list --installed

# Lister les paquets pouvant être mis à jour
apt list --upgradable
```

### Autres gestionnaires

```bash
# pip - paquets Python
pip install paquet
pip3 install paquet

# snap - applications conteneurisées
sudo snap install application

# flatpak - applications sandboxées
flatpak install application
```

---

## 10. Redirections et pipes

### Redirections

```bash
# Rediriger la sortie vers un fichier (écrase)
commande > fichier.txt

# Rediriger en ajoutant à la fin
commande >> fichier.txt

# Rediriger l'entrée depuis un fichier
commande < fichier.txt

# Rediriger les erreurs
commande 2> erreurs.txt

# Rediriger sortie et erreurs
commande > sortie.txt 2>&1
# ou (bash moderne)
commande &> sortie.txt

# Ignorer les erreurs
commande 2> /dev/null

# Ignorer toute sortie
commande > /dev/null 2>&1
```

### Pipes (tubes)

Le pipe `|` envoie la sortie d'une commande vers l'entrée d'une autre :

```bash
# Compter les fichiers
ls | wc -l

# Filtrer les processus Python
ps aux | grep python

# Paginer une longue sortie
cat long_fichier.txt | less

# Chaîner plusieurs commandes
cat fichier.txt | grep "motif" | sort | uniq

# Trier et compter les occurrences
cat log.txt | cut -d' ' -f1 | sort | uniq -c | sort -rn
```

### Commandes utiles pour pipes

```bash
# wc - compter
wc fichier.txt          # lignes, mots, caractères
wc -l fichier.txt       # lignes seulement

# sort - trier
sort fichier.txt        # tri alphabétique
sort -n fichier.txt     # tri numérique
sort -r fichier.txt     # tri inverse

# uniq - dédupliquer (requiert tri préalable)
sort fichier.txt | uniq
sort fichier.txt | uniq -c    # avec comptage

# cut - extraire des colonnes
cut -d':' -f1 /etc/passwd     # premier champ, délimiteur :
cut -c1-10 fichier.txt        # caractères 1 à 10

# tr - traduire/supprimer caractères
echo "HELLO" | tr 'A-Z' 'a-z'  # minuscules
cat fichier.txt | tr -d '\r'   # supprimer retours Windows

# sed - éditeur de flux
sed 's/ancien/nouveau/g' fichier.txt    # remplacer
sed -i 's/ancien/nouveau/g' fichier.txt # remplacer sur place

# awk - traitement de texte
awk '{print $1}' fichier.txt            # première colonne
awk -F: '{print $1}' /etc/passwd        # avec délimiteur
```

### Commandes multiples

```bash
# Exécuter séquentiellement (ignorer erreurs)
commande1 ; commande2

# Exécuter si la précédente réussit
commande1 && commande2

# Exécuter si la précédente échoue
commande1 || commande2

# Exemple : mise à jour complète
sudo apt update && sudo apt upgrade -y || echo "Échec mise à jour"

# Grouper des commandes
(cd /tmp && ls)    # exécute dans un sous-shell
{ cd /tmp; ls; }   # exécute dans le shell actuel
```

---

## 11. Recherche de fichiers et contenu

### find - Rechercher des fichiers

```bash
# Rechercher par nom
find /home -name "*.py"

# Recherche insensible à la casse
find /home -iname "*.PY"

# Rechercher par type
find /var -type f    # fichiers
find /var -type d    # dossiers
find /var -type l    # liens symboliques

# Rechercher par taille
find / -size +100M   # plus de 100 Mo
find / -size -10k    # moins de 10 Ko

# Rechercher par date
find /home -mtime -7      # modifié dans les 7 derniers jours
find /home -mmin -60      # modifié dans la dernière heure

# Rechercher par permissions
find / -perm 777          # permissions 777
find / -perm -u+x         # exécutable par le propriétaire

# Rechercher et exécuter une commande
find /tmp -name "*.log" -exec rm {} \;
find /home -name "*.py" -exec grep "import" {} \;

# Exclure des dossiers
find / -path /proc -prune -o -name "*.conf" -print

# Limiter la profondeur
find /home -maxdepth 2 -name "*.txt"
```

### locate - Recherche rapide (base de données)

```bash
# Installer et mettre à jour la base
sudo apt install mlocate
sudo updatedb

# Rechercher
locate fichier.txt

# Insensible à la casse
locate -i fichier

# Limiter les résultats
locate -n 10 "*.py"
```

### grep - Rechercher dans le contenu

```bash
# Rechercher un motif dans un fichier
grep "erreur" fichier.log

# Recherche récursive dans un dossier
grep -r "TODO" /home/pi/projet

# Insensible à la casse
grep -i "warning" fichier.log

# Afficher les numéros de ligne
grep -n "def " script.py

# Afficher le contexte (lignes avant/après)
grep -B 2 -A 2 "ERROR" log.txt

# Inverser (lignes ne contenant pas)
grep -v "DEBUG" log.txt

# Compter les occurrences
grep -c "motif" fichier.txt

# Lister seulement les fichiers correspondants
grep -l "import os" *.py

# Expressions régulières étendues
grep -E "erreur|warning|fatal" log.txt

# Mots entiers seulement
grep -w "test" fichier.txt
```

### which et whereis - Localiser des commandes

```bash
# Chemin d'un exécutable
which python3
# /usr/bin/python3

# Binaire, sources et man
whereis python3
# python3: /usr/bin/python3 /usr/lib/python3 /usr/share/man/man1/python3.1.gz
```

---

## 12. Variables d'environnement

### Afficher les variables

```bash
# Toutes les variables d'environnement
env

# Une variable spécifique
echo $HOME
echo $PATH
echo $USER

# Variables importantes :
# HOME - dossier personnel
# PATH - chemins des exécutables
# USER - utilisateur actuel
# SHELL - shell actuel
# PWD - répertoire courant
# LANG - langue du système
```

### Définir des variables

```bash
# Variable de session (temporaire)
export MA_VARIABLE="valeur"

# Variable locale (script seulement)
MA_VAR="valeur"

# Utiliser une variable
echo $MA_VARIABLE
echo "Chemin : $HOME/projets"

# Supprimer une variable
unset MA_VARIABLE
```

### Variables permanentes

```bash
# Éditer ~/.bashrc pour l'utilisateur
nano ~/.bashrc

# Ajouter à la fin :
export MON_API_KEY="abc123"
export PATH="$HOME/bin:$PATH"

# Recharger
source ~/.bashrc

# Variables système (tous les utilisateurs)
sudo nano /etc/environment
```

### Le PATH

```bash
# Afficher le PATH
echo $PATH

# Ajouter un dossier au PATH (temporaire)
export PATH="$HOME/scripts:$PATH"

# Ajouter de façon permanente (dans ~/.bashrc)
export PATH="$HOME/.local/bin:$PATH"

# Vérifier si un programme est dans le PATH
which nom_programme
```

---

## 13. Scripts Bash

### Premier script

Créez un fichier `mon_script.sh` :

```bash
#!/bin/bash
# Ce script affiche un message

echo "Bonjour, je suis un script !"
echo "Nous sommes le $(date)"
echo "Vous êtes : $USER"
```

Rendez-le exécutable et lancez :

```bash
chmod +x mon_script.sh
./mon_script.sh
```

Le **shebang** `#!/bin/bash` indique quel interpréteur utiliser.

### Variables

```bash
#!/bin/bash

# Définir des variables
nom="Raspberry Pi"
version=5
prix=65.5

# Utiliser des variables
echo "Le $nom version $version coûte $prix euros"

# Résultat d'une commande
date_actuelle=$(date +%Y-%m-%d)
nb_fichiers=$(ls | wc -l)
echo "Date : $date_actuelle, Fichiers : $nb_fichiers"

# Arguments du script
# $0 = nom du script
# $1, $2, ... = arguments
# $# = nombre d'arguments
# $@ = tous les arguments
echo "Script : $0"
echo "Premier argument : $1"
echo "Nombre d'arguments : $#"
```

### Structures conditionnelles

```bash
#!/bin/bash

age=18

# if / then / else
if [ $age -ge 18 ]; then
    echo "Majeur"
else
    echo "Mineur"
fi

# elif
note=75
if [ $note -ge 90 ]; then
    echo "Excellent"
elif [ $note -ge 70 ]; then
    echo "Bien"
elif [ $note -ge 50 ]; then
    echo "Passable"
else
    echo "Insuffisant"
fi

# Tests sur fichiers
if [ -f "/etc/passwd" ]; then
    echo "Le fichier existe"
fi

if [ -d "/home/pi" ]; then
    echo "Le dossier existe"
fi

# Tests sur chaînes
if [ -z "$variable" ]; then
    echo "Variable vide"
fi

if [ "$str1" = "$str2" ]; then
    echo "Chaînes égales"
fi
```

**Opérateurs de comparaison (nombres) :**
| Opérateur | Signification |
|-----------|---------------|
| `-eq` | égal |
| `-ne` | différent |
| `-lt` | inférieur |
| `-le` | inférieur ou égal |
| `-gt` | supérieur |
| `-ge` | supérieur ou égal |

**Tests sur fichiers :**
| Option | Test |
|--------|------|
| `-f` | fichier existe |
| `-d` | dossier existe |
| `-e` | existe (fichier ou dossier) |
| `-r` | lisible |
| `-w` | modifiable |
| `-x` | exécutable |
| `-s` | non vide |

### Boucles

```bash
#!/bin/bash

# Boucle for
for i in 1 2 3 4 5; do
    echo "Itération $i"
done

# For avec séquence
for i in {1..10}; do
    echo "Nombre : $i"
done

# For avec pas
for i in {0..100..10}; do
    echo "Dizaine : $i"
done

# For sur fichiers
for fichier in *.txt; do
    echo "Traitement de $fichier"
done

# Style C
for ((i=0; i<5; i++)); do
    echo "Index : $i"
done

# Boucle while
compteur=0
while [ $compteur -lt 5 ]; do
    echo "Compteur : $compteur"
    ((compteur++))
done

# Lecture d'un fichier ligne par ligne
while read ligne; do
    echo "Ligne : $ligne"
done < fichier.txt

# Boucle until (jusqu'à ce que)
until [ $compteur -eq 0 ]; do
    echo "Décompte : $compteur"
    ((compteur--))
done
```

### Fonctions

```bash
#!/bin/bash

# Définir une fonction
dire_bonjour() {
    echo "Bonjour !"
}

# Fonction avec paramètres
saluer() {
    local nom=$1
    local age=$2
    echo "Bonjour $nom, tu as $age ans"
}

# Fonction avec valeur de retour
est_pair() {
    local nombre=$1
    if [ $((nombre % 2)) -eq 0 ]; then
        return 0  # vrai (succès)
    else
        return 1  # faux (échec)
    fi
}

# Fonction retournant une chaîne
obtenir_date() {
    echo $(date +%Y-%m-%d)
}

# Appeler les fonctions
dire_bonjour
saluer "Pierre" 25

if est_pair 42; then
    echo "42 est pair"
fi

ma_date=$(obtenir_date)
echo "Date : $ma_date"
```

### Script complet exemple

```bash
#!/bin/bash
#
# Script de surveillance système
# Usage: ./surveillance.sh [seuil_cpu] [seuil_mem]
#

# Valeurs par défaut
SEUIL_CPU=${1:-80}
SEUIL_MEM=${2:-80}
LOG_FILE="/var/log/surveillance.log"

# Fonction de log
log_message() {
    local niveau=$1
    local message=$2
    echo "$(date '+%Y-%m-%d %H:%M:%S') [$niveau] $message" >> "$LOG_FILE"
}

# Vérifier utilisation CPU
check_cpu() {
    local cpu=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)
    cpu=${cpu%.*}  # Convertir en entier

    if [ "$cpu" -gt "$SEUIL_CPU" ]; then
        log_message "ALERTE" "CPU à ${cpu}% (seuil: ${SEUIL_CPU}%)"
        return 1
    fi
    return 0
}

# Vérifier utilisation mémoire
check_memoire() {
    local mem=$(free | grep Mem | awk '{print int($3/$2 * 100)}')

    if [ "$mem" -gt "$SEUIL_MEM" ]; then
        log_message "ALERTE" "Mémoire à ${mem}% (seuil: ${SEUIL_MEM}%)"
        return 1
    fi
    return 0
}

# Vérifier espace disque
check_disque() {
    local usage=$(df / | tail -1 | awk '{print $5}' | tr -d '%')

    if [ "$usage" -gt 90 ]; then
        log_message "ALERTE" "Disque à ${usage}%"
        return 1
    fi
    return 0
}

# Fonction principale
main() {
    echo "=== Surveillance système ==="
    echo "Seuils - CPU: ${SEUIL_CPU}%, Mémoire: ${SEUIL_MEM}%"
    echo ""

    local alertes=0

    echo -n "Vérification CPU... "
    if check_cpu; then
        echo "OK"
    else
        echo "ALERTE"
        ((alertes++))
    fi

    echo -n "Vérification mémoire... "
    if check_memoire; then
        echo "OK"
    else
        echo "ALERTE"
        ((alertes++))
    fi

    echo -n "Vérification disque... "
    if check_disque; then
        echo "OK"
    else
        echo "ALERTE"
        ((alertes++))
    fi

    echo ""
    if [ $alertes -eq 0 ]; then
        echo "Aucune alerte."
        exit 0
    else
        echo "$alertes alerte(s) détectée(s)."
        exit 1
    fi
}

# Lancer le script
main
```

---

## 14. Tâches planifiées avec Cron

### Comprendre cron

**cron** est le planificateur de tâches de Linux. Il permet d'exécuter des commandes à des moments précis.

### Éditer la crontab

```bash
# Éditer sa crontab
crontab -e

# Lister les tâches planifiées
crontab -l

# Supprimer toutes les tâches
crontab -r

# Éditer la crontab d'un autre utilisateur (root)
sudo crontab -u pi -e
```

### Format d'une entrée cron

```
┌───────────── minute (0-59)
│ ┌───────────── heure (0-23)
│ │ ┌───────────── jour du mois (1-31)
│ │ │ ┌───────────── mois (1-12)
│ │ │ │ ┌───────────── jour de la semaine (0-7, 0 et 7 = dimanche)
│ │ │ │ │
* * * * * commande
```

### Exemples de planification

```bash
# Toutes les minutes
* * * * * /home/pi/script.sh

# Toutes les 5 minutes
*/5 * * * * /home/pi/script.sh

# Toutes les heures à la minute 0
0 * * * * /home/pi/script.sh

# Tous les jours à 3h00
0 3 * * * /home/pi/backup.sh

# Tous les lundis à 8h30
30 8 * * 1 /home/pi/rapport.sh

# Le 1er de chaque mois à minuit
0 0 1 * * /home/pi/mensuel.sh

# Du lundi au vendredi à 9h
0 9 * * 1-5 /home/pi/semaine.sh

# Toutes les 15 minutes de 9h à 17h
*/15 9-17 * * * /home/pi/verif.sh

# Deux fois par jour (6h et 18h)
0 6,18 * * * /home/pi/script.sh
```

### Raccourcis spéciaux

```bash
@reboot    # Au démarrage
@hourly    # Toutes les heures (0 * * * *)
@daily     # Tous les jours (0 0 * * *)
@weekly    # Toutes les semaines (0 0 * * 0)
@monthly   # Tous les mois (0 0 1 * *)
@yearly    # Tous les ans (0 0 1 1 *)
```

### Exemple de crontab complète

```bash
# Éditer avec : crontab -e

# Variables d'environnement
SHELL=/bin/bash
PATH=/usr/local/bin:/usr/bin:/bin
MAILTO=admin@example.com

# Surveillance système toutes les 5 minutes
*/5 * * * * /home/pi/scripts/surveillance.sh >> /var/log/surveillance.log 2>&1

# Backup quotidien à 2h
0 2 * * * /home/pi/scripts/backup.sh

# Nettoyage des logs le dimanche à 4h
0 4 * * 0 find /var/log -name "*.log" -mtime +30 -delete

# Mise à jour système le samedi à 3h
0 3 * * 6 sudo apt update && sudo apt -y upgrade

# Script personnalisé au démarrage
@reboot /home/pi/scripts/startup.sh
```

### Logs et dépannage

```bash
# Voir les logs cron
grep CRON /var/log/syslog

# Rediriger la sortie vers un fichier
* * * * * /script.sh >> /var/log/script.log 2>&1

# Envoyer par email (si configuré)
MAILTO=votre@email.com
* * * * * /script.sh
```

---

## 15. Services avec Systemd

### Comprendre systemd

**systemd** est le gestionnaire de services moderne de Linux. Il :
- Démarre les services au boot
- Les supervise et les redémarre si nécessaire
- Gère les dépendances entre services

### Commandes systemctl de base

```bash
# État d'un service
sudo systemctl status ssh
sudo systemctl status nginx

# Démarrer un service
sudo systemctl start ssh

# Arrêter un service
sudo systemctl stop ssh

# Redémarrer un service
sudo systemctl restart ssh

# Recharger la configuration (sans arrêter)
sudo systemctl reload nginx

# Activer au démarrage
sudo systemctl enable ssh

# Désactiver au démarrage
sudo systemctl disable ssh

# Activer et démarrer immédiatement
sudo systemctl enable --now ssh

# Vérifier si actif
systemctl is-active ssh

# Vérifier si activé au boot
systemctl is-enabled ssh
```

### Lister les services

```bash
# Tous les services
systemctl list-units --type=service

# Services actifs
systemctl list-units --type=service --state=running

# Services échoués
systemctl list-units --type=service --state=failed

# Tous les services (y compris inactifs)
systemctl list-unit-files --type=service
```

### Créer son propre service

Créez un fichier `/etc/systemd/system/mon_app.service` :

```ini
[Unit]
Description=Mon Application Python
After=network.target

[Service]
Type=simple
User=pi
WorkingDirectory=/home/pi/mon_app
ExecStart=/usr/bin/python3 /home/pi/mon_app/main.py
Restart=always
RestartSec=10

# Variables d'environnement
Environment=PYTHONUNBUFFERED=1
Environment=MON_API_KEY=abc123

# Logs
StandardOutput=append:/var/log/mon_app.log
StandardError=append:/var/log/mon_app_error.log

[Install]
WantedBy=multi-user.target
```

Activez le service :

```bash
# Recharger les configurations systemd
sudo systemctl daemon-reload

# Activer et démarrer
sudo systemctl enable mon_app
sudo systemctl start mon_app

# Vérifier le statut
sudo systemctl status mon_app

# Voir les logs
sudo journalctl -u mon_app -f
```

### Types de services

```ini
# simple : le processus principal est le service (défaut)
Type=simple

# forking : le processus fork et le parent se termine
Type=forking

# oneshot : exécute une tâche puis se termine
Type=oneshot

# notify : informe systemd quand il est prêt
Type=notify
```

### Service avec redémarrage automatique

```ini
[Service]
Restart=always       # Toujours redémarrer
# ou
Restart=on-failure   # Redémarrer en cas d'échec

RestartSec=10        # Attendre 10 secondes avant redémarrage
StartLimitBurst=5    # Maximum 5 redémarrages...
StartLimitIntervalSec=60  # ...par minute
```

### Logs avec journalctl

```bash
# Logs d'un service
sudo journalctl -u ssh

# Logs en temps réel
sudo journalctl -u ssh -f

# Logs depuis le dernier boot
sudo journalctl -u ssh -b

# Logs des dernières heures
sudo journalctl -u ssh --since "2 hours ago"

# Logs JSON (pour parsing)
sudo journalctl -u ssh -o json-pretty

# Taille des logs
sudo journalctl --disk-usage

# Nettoyer les anciens logs
sudo journalctl --vacuum-time=2weeks
```

---

## 16. Commandes réseau

### Informations réseau

```bash
# Afficher la configuration réseau
ip addr
# ou (ancien)
ifconfig

# Afficher les interfaces
ip link show

# Table de routage
ip route
# ou
route -n

# DNS utilisés
cat /etc/resolv.conf

# Nom d'hôte
hostname
hostnamectl
```

### Tester la connectivité

```bash
# Ping (test de connectivité)
ping google.com
ping -c 4 192.168.1.1    # 4 pings seulement

# Tracer la route
traceroute google.com

# Résolution DNS
nslookup google.com
dig google.com
host google.com

# Tester un port
nc -zv 192.168.1.1 22    # Test port 22
telnet 192.168.1.1 80    # Test port 80
```

### Téléchargement

```bash
# wget - télécharger un fichier
wget https://example.com/fichier.zip

# Télécharger dans un dossier spécifique
wget -P /tmp https://example.com/fichier.zip

# Télécharger avec nom personnalisé
wget -O nouveau_nom.zip https://example.com/fichier.zip

# curl - plus flexible
curl https://example.com/fichier.zip -o fichier.zip

# curl - afficher le contenu
curl https://api.example.com/data

# curl - envoyer une requête POST
curl -X POST -d "param=value"  https://api.example.com/endpoint
```

### Connexions et ports

```bash
# Afficher les connexions
ss -tuln
# ou (ancien)
netstat -tuln

# Connexions établies
ss -t

# Quel processus utilise un port
sudo lsof -i :80
sudo ss -tlnp | grep :80
```

### Configuration réseau

```bash
# Fichier de configuration (Debian/Raspberry Pi OS)
sudo nano /etc/dhcpcd.conf

# IP statique (ajouter à la fin) :
interface eth0
static ip_address=192.168.1.100/24
static routers=192.168.1.1
static domain_name_servers=192.168.1.1 8.8.8.8

# Redémarrer le service
sudo systemctl restart dhcpcd

# Wi-Fi
sudo nano /etc/wpa_supplicant/wpa_supplicant.conf
```

### SSH

```bash
# Se connecter
ssh utilisateur@adresse

# Avec un port différent
ssh -p 2222 user@host

# Copier des fichiers (scp)
scp fichier.txt user@host:/chemin/destination/
scp user@host:/chemin/fichier.txt ./

# Copier un dossier
scp -r dossier/ user@host:/chemin/

# rsync (plus efficace pour synchronisation)
rsync -avz dossier/ user@host:/chemin/dossier/
rsync -avz --delete source/ destination/
```

---

## 17. Archivage et compression

### tar - Archivage

```bash
# Créer une archive tar
tar -cvf archive.tar dossier/

# Créer une archive tar.gz (compressée)
tar -czvf archive.tar.gz dossier/

# Créer une archive tar.bz2 (meilleure compression)
tar -cjvf archive.tar.bz2 dossier/

# Extraire une archive tar
tar -xvf archive.tar

# Extraire une archive tar.gz
tar -xzvf archive.tar.gz

# Extraire dans un dossier spécifique
tar -xzvf archive.tar.gz -C /destination/

# Lister le contenu
tar -tvf archive.tar.gz
```

**Options tar :**
| Option | Signification |
|--------|---------------|
| `-c` | Créer une archive |
| `-x` | Extraire |
| `-v` | Verbose (afficher les fichiers) |
| `-f` | Spécifier le fichier archive |
| `-z` | Compression gzip |
| `-j` | Compression bzip2 |
| `-t` | Lister le contenu |

### zip - Format Windows compatible

```bash
# Créer un zip
zip -r archive.zip dossier/

# Extraire un zip
unzip archive.zip

# Extraire dans un dossier
unzip archive.zip -d /destination/

# Lister le contenu
unzip -l archive.zip
```

### gzip / gunzip

```bash
# Compresser un fichier
gzip fichier.txt
# Résultat : fichier.txt.gz (original supprimé)

# Garder l'original
gzip -k fichier.txt

# Décompresser
gunzip fichier.txt.gz
# ou
gzip -d fichier.txt.gz
```

### Informations sur le disque

```bash
# Espace disque
df -h

# Taille d'un dossier
du -sh dossier/

# Taille des sous-dossiers
du -h --max-depth=1 dossier/

# Les 10 plus gros fichiers
du -ah /home/pi | sort -rh | head -10
```

---

## 18. Exercices pratiques

### Exercice 1 : Navigation et exploration

**Objectif** : Se familiariser avec la navigation dans le système de fichiers.

1. Ouvrez un terminal
2. Affichez votre répertoire actuel
3. Listez le contenu de `/etc` en format détaillé
4. Naviguez vers `/var/log`
5. Affichez les 10 dernières lignes de `syslog`
6. Retournez à votre dossier personnel en une commande
7. Créez l'arborescence `projet/src/modules` en une commande

<details>
<summary>Solution</summary>

```bash
pwd
ls -la /etc
cd /var/log
tail syslog
cd ~
mkdir -p projet/src/modules
```
</details>

### Exercice 2 : Manipulation de fichiers

**Objectif** : Maîtriser la création, copie et suppression de fichiers.

1. Créez trois fichiers : `fichier1.txt`, `fichier2.txt`, `fichier3.txt`
2. Créez un dossier `backup`
3. Copiez tous les fichiers `.txt` dans `backup`
4. Renommez `fichier1.txt` en `principal.txt`
5. Supprimez `fichier3.txt`
6. Affichez l'arborescence de votre dossier actuel

<details>
<summary>Solution</summary>

```bash
touch fichier1.txt fichier2.txt fichier3.txt
mkdir backup
cp *.txt backup/
mv fichier1.txt principal.txt
rm fichier3.txt
tree
```
</details>

### Exercice 3 : Permissions

**Objectif** : Comprendre et modifier les permissions.

1. Créez un script `test.sh` contenant `echo "Hello"`
2. Essayez de l'exécuter (ça échoue)
3. Rendez-le exécutable
4. Exécutez-le
5. Changez les permissions à 700 (vous seul pouvez tout faire)
6. Vérifiez les permissions

<details>
<summary>Solution</summary>

```bash
echo 'echo "Hello"' > test.sh
./test.sh           # Erreur: Permission denied
chmod +x test.sh
./test.sh           # Affiche: Hello
chmod 700 test.sh
ls -l test.sh       # -rwx------
```
</details>

### Exercice 4 : Pipes et redirections

**Objectif** : Maîtriser les pipes et redirections.

1. Listez tous les fichiers de `/etc` et comptez les lignes
2. Affichez les processus et filtrez ceux contenant "bash"
3. Triez le fichier `/etc/passwd` par nom d'utilisateur et affichez les 5 premiers
4. Créez un fichier avec les informations système (date, utilisateur, espace disque)

<details>
<summary>Solution</summary>

```bash
ls /etc | wc -l
ps aux | grep bash
sort /etc/passwd | head -5
{
    echo "Date: $(date)"
    echo "Utilisateur: $USER"
    echo "Disque:"
    df -h /
} > system_info.txt
```
</details>

### Exercice 5 : Script de sauvegarde

**Objectif** : Écrire un script Bash complet.

Créez un script `backup.sh` qui :
1. Accepte un dossier source en paramètre
2. Crée une archive datée dans `/home/pi/backups/`
3. Affiche la taille de l'archive créée
4. Supprime les archives de plus de 7 jours

<details>
<summary>Solution</summary>

```bash
#!/bin/bash
# backup.sh - Script de sauvegarde

# Vérifier les paramètres
if [ -z "$1" ]; then
    echo "Usage: $0 <dossier_source>"
    exit 1
fi

SOURCE=$1
BACKUP_DIR="$HOME/backups"
DATE=$(date +%Y%m%d_%H%M%S)
ARCHIVE="backup_${DATE}.tar.gz"

# Créer le dossier de backup si nécessaire
mkdir -p "$BACKUP_DIR"

# Créer l'archive
echo "Création de la sauvegarde..."
tar -czvf "$BACKUP_DIR/$ARCHIVE" "$SOURCE"

# Afficher la taille
echo "Archive créée : $ARCHIVE"
echo "Taille : $(du -h "$BACKUP_DIR/$ARCHIVE" | cut -f1)"

# Supprimer les anciennes archives
echo "Nettoyage des anciennes archives..."
find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +7 -delete

echo "Terminé !"
```
</details>

### Exercice 6 : Service systemd

**Objectif** : Créer et gérer un service personnalisé.

1. Créez un script `/home/pi/timer.sh` qui écrit la date toutes les 10 secondes dans un log
2. Créez un service systemd pour ce script
3. Activez et démarrez le service
4. Vérifiez que les logs s'écrivent
5. Arrêtez et désactivez le service

<details>
<summary>Solution</summary>

**Script `/home/pi/timer.sh` :**
```bash
#!/bin/bash
while true; do
    echo "$(date)" >> /home/pi/timer.log
    sleep 10
done
```

**Service `/etc/systemd/system/timer.service` :**
```ini
[Unit]
Description=Timer Script

[Service]
Type=simple
User=pi
ExecStart=/home/pi/timer.sh
Restart=always

[Install]
WantedBy=multi-user.target
```

**Commandes :**
```bash
chmod +x /home/pi/timer.sh
sudo systemctl daemon-reload
sudo systemctl enable timer
sudo systemctl start timer
tail -f /home/pi/timer.log   # Vérifier
sudo systemctl stop timer
sudo systemctl disable timer
```
</details>

### Exercice 7 : Surveillance avec cron

**Objectif** : Planifier des tâches automatiques.

1. Créez un script qui enregistre l'utilisation CPU et mémoire
2. Planifiez son exécution toutes les 5 minutes
3. Planifiez un nettoyage hebdomadaire des logs de plus de 30 jours

<details>
<summary>Solution</summary>

**Script `/home/pi/stats.sh` :**
```bash
#!/bin/bash
LOGFILE="/home/pi/stats.log"
DATE=$(date '+%Y-%m-%d %H:%M:%S')
CPU=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}')
MEM=$(free | grep Mem | awk '{printf "%.1f", $3/$2 * 100}')
echo "$DATE | CPU: ${CPU}% | MEM: ${MEM}%" >> $LOGFILE
```

**Crontab (`crontab -e`) :**
```bash
# Stats toutes les 5 minutes
*/5 * * * * /home/pi/stats.sh

# Nettoyage tous les dimanches à 3h
0 3 * * 0 find /home/pi -name "*.log" -mtime +30 -delete
```
</details>

---

## Aide-mémoire rapide

### Navigation
```bash
pwd                    # Où suis-je ?
cd /chemin             # Aller à
ls -la                 # Lister détaillé
tree -L 2              # Arborescence
```

### Fichiers
```bash
touch fichier          # Créer fichier
mkdir -p a/b/c         # Créer dossiers
cp -r src dst          # Copier
mv old new             # Déplacer/renommer
rm -r dossier          # Supprimer
```

### Permissions
```bash
chmod 755 fichier      # rwxr-xr-x
chmod +x script        # Rendre exécutable
chown user:group f     # Changer propriétaire
```

### Recherche
```bash
find . -name "*.py"    # Trouver fichiers
grep -r "motif" .      # Chercher contenu
which commande         # Localiser commande
```

### Processus
```bash
ps aux                 # Liste processus
htop                   # Moniteur
kill PID               # Terminer
kill -9 PID            # Forcer terminer
```

### Paquets
```bash
sudo apt update        # Mettre à jour liste
sudo apt upgrade       # Mettre à jour paquets
sudo apt install pkg   # Installer
sudo apt remove pkg    # Supprimer
```

### Services
```bash
sudo systemctl start x    # Démarrer
sudo systemctl stop x     # Arrêter
sudo systemctl enable x   # Auto-démarrage
sudo systemctl status x   # État
```

### Réseau
```bash
ip addr                 # Config réseau
ping host               # Test connectivité
ssh user@host           # Connexion SSH
scp file user@host:/    # Copie SSH
```

---

**Félicitations !** Vous maîtrisez maintenant les bases de Linux et du terminal. Ces compétences sont essentielles pour tous les projets Raspberry Pi avancés, en particulier ceux utilisant GPIO et les capteurs que nous verrons dans le prochain module.

➡️ **Prochain module** : [Module 4 - GPIO : Les Bases](../04_GPIO_Bases/04_cours.md)
