# Module 2 : Installation et Configuration

## Table des matières
1. [Télécharger Raspberry Pi OS](#1-télécharger-raspberry-pi-os)
2. [Installer avec Raspberry Pi Imager](#2-installer-avec-raspberry-pi-imager)
3. [Premier démarrage](#3-premier-démarrage)
4. [Configuration initiale](#4-configuration-initiale)
5. [Connexion à distance (SSH)](#5-connexion-à-distance-ssh)
6. [Accès graphique à distance (VNC)](#6-accès-graphique-à-distance-vnc)
7. [Configuration réseau](#7-configuration-réseau)
8. [Mise à jour du système](#8-mise-à-jour-du-système)
9. [raspi-config : Configuration avancée](#9-raspi-config--configuration-avancée)
10. [Conseils de sécurité](#10-conseils-de-sécurité)

---

## 1. Télécharger Raspberry Pi OS

### Les versions disponibles

| Version | Description | Taille | Usage |
|---------|-------------|--------|-------|
| **Raspberry Pi OS with desktop** | Interface graphique complète | ~2.5 GB | Usage général, débutants |
| **Raspberry Pi OS with desktop and recommended software** | Desktop + logiciels préinstallés | ~4 GB | Éducation, prêt à l'emploi |
| **Raspberry Pi OS Lite** | Sans interface graphique | ~500 MB | Serveurs, projets headless |

### 32-bit vs 64-bit

```
┌─────────────────────────────────────────────────────────────────┐
│                    QUELLE VERSION CHOISIR ?                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  64-BIT (recommandé pour Pi 3/4/5)                              │
│  ✓ Meilleures performances                                      │
│  ✓ Accès à plus de 4GB de RAM                                   │
│  ✓ Logiciels modernes                                           │
│                                                                  │
│  32-BIT (pour anciens modèles)                                  │
│  ✓ Pi Zero, Pi 1, Pi 2                                          │
│  ✓ Compatibilité maximale                                       │
│  ✓ Légèrement moins gourmand                                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Où télécharger ?

**Site officiel** : https://www.raspberrypi.com/software/

Ou utilisez directement **Raspberry Pi Imager** qui télécharge automatiquement.

---

## 2. Installer avec Raspberry Pi Imager

### Télécharger Raspberry Pi Imager

Disponible pour Windows, macOS et Linux :
https://www.raspberrypi.com/software/

### Étapes d'installation

```
┌─────────────────────────────────────────────────────────────────┐
│                 ÉTAPES D'INSTALLATION                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. LANCER Raspberry Pi Imager                                   │
│                                                                  │
│  2. CHOISIR LE SYSTÈME                                          │
│     • Cliquer sur "CHOOSE OS"                                   │
│     • Sélectionner "Raspberry Pi OS (64-bit)"                   │
│                                                                  │
│  3. CHOISIR LA CARTE SD                                         │
│     • Cliquer sur "CHOOSE STORAGE"                              │
│     • Sélectionner votre carte microSD                          │
│     ⚠️ Attention : la carte sera EFFACÉE !                      │
│                                                                  │
│  4. CONFIGURER (Très important !)                               │
│     • Cliquer sur l'engrenage ⚙️ ou Ctrl+Shift+X                │
│     • Voir section suivante                                     │
│                                                                  │
│  5. ÉCRIRE                                                      │
│     • Cliquer sur "WRITE"                                       │
│     • Attendre ~5-15 minutes                                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Configuration avancée (CRUCIAL !)

Appuyez sur **Ctrl+Shift+X** ou cliquez sur l'**engrenage** pour accéder aux options :

```
┌─────────────────────────────────────────────────────────────────┐
│              OPTIONS DE CONFIGURATION AVANCÉE                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ✓ Set hostname: raspberrypi.local                              │
│    Nom de votre Pi sur le réseau                                │
│                                                                  │
│  ✓ Enable SSH                                                   │
│    ○ Use password authentication                                │
│    ○ Allow public-key authentication only                       │
│                                                                  │
│  ✓ Set username and password                                    │
│    Username: pi (ou votre choix)                                │
│    Password: ************ (CHANGEZ LE MOT DE PASSE PAR DÉFAUT!) │
│                                                                  │
│  ✓ Configure wireless LAN                                       │
│    SSID: Votre_WiFi                                             │
│    Password: ************                                       │
│    Wireless LAN country: FR                                     │
│                                                                  │
│  ✓ Set locale settings                                          │
│    Time zone: Europe/Paris                                      │
│    Keyboard layout: fr                                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Avantages de cette préconfiguration :**
- Le Pi démarre et se connecte automatiquement au Wi-Fi
- SSH est activé immédiatement
- Pas besoin d'écran/clavier pour la configuration initiale !

---

## 3. Premier démarrage

### Avec écran/clavier

1. Insérer la carte microSD
2. Brancher clavier, souris, écran HDMI
3. Brancher l'alimentation (en dernier !)
4. Attendre le démarrage (~1-2 minutes au premier boot)
5. Suivre l'assistant de configuration

### Sans écran (Headless)

Si vous avez configuré SSH et Wi-Fi dans Imager :

1. Insérer la carte SD et brancher l'alimentation
2. Attendre ~2 minutes que le Pi démarre
3. Se connecter en SSH :

```bash
# Depuis un terminal (Linux/Mac) ou PowerShell/Git Bash (Windows)
ssh pi@raspberrypi.local

# Si le hostname ne fonctionne pas, trouver l'IP :
# - Vérifier sur votre box/routeur
# - Utiliser : ping raspberrypi.local
# - Scanner le réseau : nmap -sn 192.168.1.0/24
```

### Voyants LED

| LED | Signification |
|-----|---------------|
| **Rouge fixe** | Alimentation OK |
| **Vert clignotant** | Activité carte SD (lecture/écriture) |
| **Vert fixe** | Pas d'activité |
| **Rouge clignotant** | Problème d'alimentation |
| **Aucune LED** | Alimentation absente ou défaillante |

### Problèmes courants au démarrage

```
┌─────────────────────────────────────────────────────────────────┐
│                    DÉPANNAGE PREMIER DÉMARRAGE                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ❌ Écran noir / Pas d'affichage                                │
│     → Vérifier le câble HDMI (brancher AVANT l'alimentation)    │
│     → Tester un autre port HDMI sur le Pi                       │
│     → Tester un autre écran                                     │
│                                                                  │
│  ❌ LED rouge clignote                                          │
│     → Alimentation insuffisante (utiliser 5V 3A)                │
│     → Câble USB-C de mauvaise qualité                           │
│                                                                  │
│  ❌ Boot loop (redémarre en boucle)                             │
│     → Carte SD corrompue, re-flasher                            │
│     → Carte SD de mauvaise qualité                              │
│                                                                  │
│  ❌ SSH : "Connection refused"                                  │
│     → SSH non activé, reconfigurer avec Imager                  │
│     → Mauvaise IP                                               │
│                                                                  │
│  ❌ Wi-Fi ne se connecte pas                                    │
│     → Vérifier SSID et mot de passe                             │
│     → Vérifier le pays Wi-Fi (FR)                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. Configuration initiale

### Assistant graphique

Au premier démarrage avec écran, un assistant vous guide :

1. **Pays, langue, fuseau horaire**
2. **Création de l'utilisateur** (si non fait dans Imager)
3. **Connexion Wi-Fi**
4. **Mise à jour**
5. **Redémarrage**

### Exploration du bureau

```
┌─────────────────────────────────────────────────────────────────┐
│ Applications  Fichiers  Terminal                       🔊 📶 🔋 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   📁                    🌐                    🐍                │
│  Files              Chromium             Thonny                 │
│                                        (Python IDE)             │
│                                                                  │
│   📟                    ⚙️                    📖                │
│ Terminal         Preferences            Help                    │
│                                                                  │
│                                                                  │
│                                                                  │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│ Menu Raspberry Pi (en haut à gauche) :                          │
│ • Programming    → Thonny, Scratch, Geany                       │
│ • Internet       → Chromium                                     │
│ • Accessories    → Terminal, File Manager, Text Editor          │
│ • Preferences    → Configuration, Apparence                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 5. Connexion à distance (SSH)

### Qu'est-ce que SSH ?

**SSH** (Secure Shell) permet de contrôler le Pi à distance via un terminal, sans écran ni clavier connectés.

### Activer SSH

**Méthode 1 : Via Raspberry Pi Imager** (recommandé - avant installation)

**Méthode 2 : Via le bureau**
```
Menu > Preferences > Raspberry Pi Configuration > Interfaces > SSH : Enable
```

**Méthode 3 : Via raspi-config**
```bash
sudo raspi-config
# Navigate to: Interface Options > SSH > Yes
```

**Méthode 4 : Créer un fichier (avant le premier boot)**
```bash
# Sur la partition "boot" de la carte SD, créer un fichier vide nommé "ssh"
touch /Volumes/boot/ssh  # macOS
# ou
echo > D:\ssh            # Windows (remplacer D: par la lettre de la partition boot)
```

### Se connecter en SSH

```bash
# Syntaxe de base
ssh utilisateur@adresse_ip

# Exemples
ssh pi@192.168.1.42
ssh pi@raspberrypi.local

# Première connexion : accepter la clé
# The authenticity of host '192.168.1.42' can't be established.
# ECDSA key fingerprint is SHA256:xxxxx
# Are you sure you want to continue connecting (yes/no)? yes
```

### Clients SSH

| Plateforme | Client |
|------------|--------|
| **Linux / macOS** | Terminal intégré (`ssh` en ligne de commande) |
| **Windows 10/11** | PowerShell ou Terminal (`ssh` intégré) |
| **Windows (ancien)** | PuTTY (logiciel gratuit) |
| **Mobile** | Termius, JuiceSSH |

### Connexion avec clé SSH (plus sécurisé)

```bash
# 1. Générer une paire de clés (sur votre PC, pas le Pi)
ssh-keygen -t ed25519 -C "mon-pc"
# Appuyez Entrée pour tout (ou définissez une passphrase)

# 2. Copier la clé publique sur le Pi
ssh-copy-id pi@raspberrypi.local

# 3. Se connecter (plus besoin de mot de passe !)
ssh pi@raspberrypi.local
```

### Fichier de configuration SSH

Créez `~/.ssh/config` sur votre PC :

```
Host raspi
    HostName raspberrypi.local
    User pi
    IdentityFile ~/.ssh/id_ed25519

Host raspi-ip
    HostName 192.168.1.42
    User pi
```

Puis connectez-vous simplement avec :
```bash
ssh raspi
```

---

## 6. Accès graphique à distance (VNC)

### Qu'est-ce que VNC ?

**VNC** (Virtual Network Computing) permet de voir et contrôler le bureau graphique du Pi à distance.

### Activer VNC sur le Pi

```bash
# Via raspi-config
sudo raspi-config
# Interface Options > VNC > Yes

# Ou via le bureau
# Preferences > Raspberry Pi Configuration > Interfaces > VNC : Enable
```

### Client VNC

Téléchargez **RealVNC Viewer** (gratuit) :
https://www.realvnc.com/fr/connect/download/viewer/

### Se connecter

1. Ouvrir RealVNC Viewer
2. Entrer l'adresse : `raspberrypi.local` ou `192.168.1.42`
3. Entrer le nom d'utilisateur et mot de passe du Pi
4. Le bureau apparaît !

### Mode headless (sans écran)

Si le Pi n'a jamais eu d'écran connecté, la résolution VNC peut être très petite. Pour la forcer :

```bash
sudo raspi-config
# Display Options > VNC Resolution > Choisir 1920x1080 ou autre
# Redémarrer
```

Ou éditer `/boot/config.txt` :
```
hdmi_force_hotplug=1
hdmi_group=2
hdmi_mode=82  # 1920x1080 60Hz
```

---

## 7. Configuration réseau

### Wi-Fi

**Via le bureau :**
Cliquer sur l'icône réseau en haut à droite, sélectionner le réseau.

**Via la ligne de commande :**

```bash
# Scanner les réseaux disponibles
sudo iwlist wlan0 scan | grep ESSID

# Configurer le Wi-Fi
sudo raspi-config
# System Options > Wireless LAN

# Ou éditer directement le fichier (ancienne méthode)
sudo nano /etc/wpa_supplicant/wpa_supplicant.conf
```

Contenu de `wpa_supplicant.conf` :
```
ctrl_interface=DIR=/var/run/wpa_supplicant GROUP=netdev
update_config=1
country=FR

network={
    ssid="NomDuReseau"
    psk="MotDePasse"
    key_mgmt=WPA-PSK
}
```

### IP statique

Éditer `/etc/dhcpcd.conf` :

```bash
sudo nano /etc/dhcpcd.conf
```

Ajouter à la fin :

```
# Configuration IP statique pour eth0 (Ethernet)
interface eth0
static ip_address=192.168.1.100/24
static routers=192.168.1.1
static domain_name_servers=192.168.1.1 8.8.8.8

# Configuration IP statique pour wlan0 (Wi-Fi)
interface wlan0
static ip_address=192.168.1.101/24
static routers=192.168.1.1
static domain_name_servers=192.168.1.1 8.8.8.8
```

Redémarrer le service :
```bash
sudo systemctl restart dhcpcd
```

### Commandes réseau utiles

```bash
# Voir la configuration réseau
ip addr
ifconfig  # Ancienne commande

# Tester la connectivité
ping google.com
ping 192.168.1.1  # Votre routeur

# Voir les connexions actives
netstat -tulpn
ss -tulpn

# Afficher les routes
ip route

# Redémarrer le réseau
sudo systemctl restart networking
```

---

## 8. Mise à jour du système

### Mise à jour régulière (IMPORTANT !)

```bash
# Mettre à jour la liste des paquets disponibles
sudo apt update

# Mettre à jour les paquets installés
sudo apt upgrade -y

# Ou en une commande
sudo apt update && sudo apt upgrade -y
```

### Mise à jour complète (distribution)

```bash
# Mise à jour majeure (nouvelles versions de paquets)
sudo apt full-upgrade -y
```

### Nettoyer après mise à jour

```bash
# Supprimer les paquets obsolètes
sudo apt autoremove -y

# Nettoyer le cache des paquets
sudo apt clean
```

### Mettre à jour le firmware

```bash
# Vérifier la version actuelle
vcgencmd version

# Mettre à jour (facultatif, peut être risqué)
sudo rpi-update

# ⚠️ rpi-update installe le firmware de développement
# N'utiliser que si nécessaire ou recommandé
```

### Automatiser les mises à jour

```bash
# Installer unattended-upgrades
sudo apt install unattended-upgrades

# Configurer
sudo dpkg-reconfigure --priority=low unattended-upgrades
```

---

## 9. raspi-config : Configuration avancée

### Lancer raspi-config

```bash
sudo raspi-config
```

### Menu principal

```
┌─────────────────────────────────────────────────────────────────┐
│                    RASPBERRY PI CONFIGURATION                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1 System Options      → Mot de passe, hostname, boot, réseau  │
│  2 Display Options     → Résolution, overscan, écran           │
│  3 Interface Options   → SSH, VNC, SPI, I2C, Serial, Camera    │
│  4 Performance Options → Overclock, GPU memory                  │
│  5 Localisation Options→ Langue, timezone, clavier, Wi-Fi      │
│  6 Advanced Options    → Expand filesystem, boot order         │
│  8 Update              → Mettre à jour raspi-config            │
│  9 About               → Information                           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Options importantes

#### Interface Options

| Option | Description |
|--------|-------------|
| **SSH** | Accès terminal distant |
| **VNC** | Bureau distant |
| **SPI** | Communication SPI (écrans, capteurs) |
| **I2C** | Communication I2C (capteurs, afficheurs) |
| **Serial Port** | Communication série |
| **1-Wire** | Protocole 1-Wire (capteurs de température) |
| **Remote GPIO** | Contrôle GPIO à distance |

#### Performance Options

```bash
# Mémoire GPU (pour projets sans écran)
# 16 MB minimum pour headless
# 128 MB ou plus pour vidéo/caméra
GPU Memory: 64 → 16  # Pour serveur headless
```

#### Advanced Options

```bash
# Étendre le système de fichiers (important au premier démarrage)
# Si la carte SD n'est pas utilisée à 100%
Expand Filesystem

# Boot Order (Pi 4/5)
# Permet de booter depuis USB/SSD
Boot Order → USB Boot
```

---

## 10. Conseils de sécurité

### 1. Changer le mot de passe par défaut

```bash
passwd
# Entrez l'ancien mot de passe, puis le nouveau (2 fois)
```

### 2. Créer un nouvel utilisateur

```bash
# Créer un utilisateur
sudo adduser monuser

# Lui donner les droits sudo
sudo usermod -aG sudo monuser

# (Optionnel) Supprimer l'utilisateur pi après avoir testé le nouveau
sudo deluser pi
```

### 3. Configurer le pare-feu

```bash
# Installer ufw (Uncomplicated Firewall)
sudo apt install ufw

# Autoriser SSH
sudo ufw allow ssh

# Activer le pare-feu
sudo ufw enable

# Vérifier le statut
sudo ufw status
```

### 4. Désactiver les services inutiles

```bash
# Lister les services actifs
systemctl list-units --type=service --state=running

# Désactiver un service
sudo systemctl disable bluetooth  # Exemple si vous n'utilisez pas le Bluetooth
```

### 5. Mises à jour automatiques de sécurité

```bash
sudo apt install unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
```

### 6. Fail2ban (protection contre brute-force)

```bash
# Installer
sudo apt install fail2ban

# Copier la config
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local

# Éditer et activer la protection SSH
sudo nano /etc/fail2ban/jail.local

# Redémarrer
sudo systemctl restart fail2ban
```

### 7. Changer le port SSH

```bash
sudo nano /etc/ssh/sshd_config

# Changer la ligne :
# Port 22
Port 2222  # Ou un autre port

sudo systemctl restart ssh
```

### Checklist de sécurité

- [ ] Mot de passe changé (pas "raspberry" !)
- [ ] Mises à jour installées
- [ ] SSH par clé publique (désactiver mot de passe)
- [ ] Pare-feu activé
- [ ] Fail2ban installé
- [ ] Services inutiles désactivés
- [ ] Sauvegardes configurées

---

## Récapitulatif du Module 2

### Commandes essentielles

```bash
# Mise à jour
sudo apt update && sudo apt upgrade -y

# Configuration
sudo raspi-config

# Réseau
ip addr                    # Voir l'IP
ping raspberrypi.local     # Tester la connexion

# SSH
ssh pi@raspberrypi.local

# Système
sudo reboot                # Redémarrer
sudo shutdown -h now       # Éteindre
```

### Ce que vous avez appris

1. Installer Raspberry Pi OS avec Imager
2. Configurer avant le premier démarrage
3. Se connecter en SSH et VNC
4. Configurer le réseau
5. Mettre à jour le système
6. Utiliser raspi-config
7. Sécuriser le Raspberry Pi

---

**Prochain module :** Linux et Terminal - Maîtrisez les commandes essentielles pour contrôler votre Pi comme un pro !
