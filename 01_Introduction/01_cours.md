# Module 1 : Introduction au Raspberry Pi

## Table des matières
1. [Qu'est-ce que le Raspberry Pi ?](#1-quest-ce-que-le-raspberry-pi-)
2. [Histoire et philosophie](#2-histoire-et-philosophie)
3. [Les différents modèles](#3-les-différents-modèles)
4. [Architecture et composants](#4-architecture-et-composants)
5. [Cas d'usage et possibilités](#5-cas-dusage-et-possibilités)
6. [Raspberry Pi vs Arduino](#6-raspberry-pi-vs-arduino)
7. [Matériel nécessaire pour démarrer](#7-matériel-nécessaire-pour-démarrer)
8. [Écosystème et communauté](#8-écosystème-et-communauté)

---

## 1. Qu'est-ce que le Raspberry Pi ?

### Définition

Le **Raspberry Pi** est un **ordinateur monocarte** (Single Board Computer - SBC) de la taille d'une carte de crédit. Malgré sa petite taille, c'est un ordinateur complet capable de faire fonctionner un système d'exploitation, naviguer sur internet, programmer, et bien plus encore.

### Caractéristiques clés

| Caractéristique | Description |
|----------------|-------------|
| **Taille** | 85mm × 56mm (modèle standard) |
| **Processeur** | ARM (même architecture que les smartphones) |
| **Système d'exploitation** | Linux (Raspberry Pi OS), Windows IoT, et autres |
| **Prix** | De 5€ (Pi Zero) à 80€ (Pi 5 8GB) |
| **Alimentation** | USB-C (5V, 3A pour les modèles récents) |
| **Connectivité** | Wi-Fi, Bluetooth, Ethernet, USB, HDMI, GPIO |

### Ce que le Raspberry Pi peut faire

```
┌─────────────────────────────────────────────────────────────────┐
│                    RASPBERRY PI - Possibilités                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🖥️ ORDINATEUR DE BUREAU                                        │
│     • Navigation web, bureautique, programmation                 │
│                                                                  │
│  🎮 CONSOLE DE JEUX RÉTRO                                        │
│     • RetroPie, Batocera, RecalBox                              │
│                                                                  │
│  🏠 DOMOTIQUE                                                    │
│     • Home Assistant, contrôle de la maison                     │
│                                                                  │
│  🌐 SERVEUR                                                      │
│     • Web, DNS (Pi-hole), VPN, NAS                              │
│                                                                  │
│  🤖 ROBOTIQUE                                                    │
│     • Robots autonomes, drones                                  │
│                                                                  │
│  📷 SURVEILLANCE                                                 │
│     • Caméra de sécurité, détection de mouvement                │
│                                                                  │
│  🔧 ÉLECTRONIQUE                                                 │
│     • Projets DIY, capteurs, automatisation                     │
│                                                                  │
│  🎵 MÉDIA CENTER                                                 │
│     • Kodi, lecteur multimédia                                  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Histoire et philosophie

### Les origines (2006-2012)

Le Raspberry Pi est né d'un constat : les étudiants en informatique arrivaient à l'université avec de moins en moins de connaissances pratiques en programmation.

**Eben Upton**, alors directeur des études en informatique à l'Université de Cambridge, a imaginé un ordinateur :
- **Abordable** : Accessible à tous les budgets
- **Simple** : Facile à prendre en main
- **Éducatif** : Conçu pour apprendre à programmer
- **Ouvert** : Encourageant l'expérimentation

### Chronologie

| Année | Événement |
|-------|-----------|
| **2006** | Premiers prototypes |
| **2009** | Création de la Raspberry Pi Foundation |
| **2012** | Lancement du Raspberry Pi 1 Model B (29 février) |
| **2014** | Raspberry Pi 1 Model B+ (amélioration) |
| **2015** | Raspberry Pi 2 (ARM Cortex-A7 quad-core) |
| **2015** | Raspberry Pi Zero (5$) |
| **2016** | Raspberry Pi 3 (Wi-Fi et Bluetooth intégrés) |
| **2019** | Raspberry Pi 4 (jusqu'à 8GB RAM, USB 3.0) |
| **2020** | Raspberry Pi 400 (clavier avec Pi intégré) |
| **2021** | Raspberry Pi Pico (microcontrôleur RP2040) |
| **2023** | Raspberry Pi 5 (nouveau processeur, PCIe) |

### La Raspberry Pi Foundation

Organisation caritative britannique dont la mission est :
> "Mettre la puissance de l'informatique et de la création numérique entre les mains de personnes du monde entier."

**Actions :**
- Développement du matériel Raspberry Pi
- Création de ressources éducatives gratuites
- Programmes dans les écoles
- Clubs de codage (Code Club)
- Formation des enseignants

### Philosophie Open Source

Le Raspberry Pi embrasse l'open source :
- **Documentation** ouverte et accessible
- **Schémas** électroniques publiés
- **Logiciels** libres (Linux, Python)
- **Communauté** active et entraide

---

## 3. Les différents modèles

### Raspberry Pi 5 (2023) - Le plus puissant

```
┌─────────────────────────────────────────────────────────────────┐
│                      RASPBERRY PI 5                              │
│                                                                  │
│  Processeur : Broadcom BCM2712 (ARM Cortex-A76 quad-core)       │
│  Fréquence  : 2.4 GHz                                           │
│  RAM        : 4GB ou 8GB LPDDR4X-4267                           │
│  GPU        : VideoCore VII (OpenGL ES 3.1, Vulkan 1.2)         │
│  Stockage   : microSD + NVMe via HAT                            │
│  USB        : 2× USB 3.0, 2× USB 2.0                            │
│  Réseau     : Gigabit Ethernet, Wi-Fi 802.11ac, Bluetooth 5.0   │
│  Vidéo      : 2× micro-HDMI (4K60)                              │
│  GPIO       : 40 broches                                         │
│  Nouveau    : PCIe 2.0 x1, bouton power, RTC                    │
│  Prix       : ~60€ (4GB), ~80€ (8GB)                            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Idéal pour :** Station de travail, serveur, projets gourmands en ressources

### Raspberry Pi 4 Model B (2019) - Le polyvalent

```
┌─────────────────────────────────────────────────────────────────┐
│                      RASPBERRY PI 4 Model B                      │
│                                                                  │
│  Processeur : Broadcom BCM2711 (ARM Cortex-A72 quad-core)       │
│  Fréquence  : 1.8 GHz (overclockable à 2.0 GHz)                 │
│  RAM        : 1GB, 2GB, 4GB ou 8GB LPDDR4                       │
│  GPU        : VideoCore VI (OpenGL ES 3.1)                      │
│  USB        : 2× USB 3.0, 2× USB 2.0                            │
│  Réseau     : Gigabit Ethernet (vrai), Wi-Fi ac, Bluetooth 5.0  │
│  Vidéo      : 2× micro-HDMI (4K60 ou 4K30 dual)                 │
│  GPIO       : 40 broches                                         │
│  Alimentation : USB-C (5V, 3A)                                  │
│  Prix       : ~45€ (4GB), ~75€ (8GB)                            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Idéal pour :** La plupart des projets, excellent rapport qualité/prix

### Raspberry Pi 3 Model B+ (2018)

| Spécification | Valeur |
|---------------|--------|
| Processeur | BCM2837B0 (Cortex-A53 quad-core, 1.4 GHz) |
| RAM | 1GB LPDDR2 |
| Wi-Fi | 2.4GHz et 5GHz IEEE 802.11.b/g/n/ac |
| Ethernet | Gigabit (limité à 300 Mbps via USB 2.0) |
| USB | 4× USB 2.0 |
| Vidéo | 1× HDMI full-size |
| Prix | ~35€ |

**Idéal pour :** Projets légers, Pi-hole, serveurs simples

### Raspberry Pi Zero 2 W (2021) - Le compact

```
┌─────────────────────────────────────────────────────────────────┐
│                    RASPBERRY PI ZERO 2 W                         │
│                                                                  │
│  Dimensions : 65mm × 30mm (moitié d'une carte de crédit)        │
│  Processeur : RP3A0 (Cortex-A53 quad-core, 1 GHz)               │
│  RAM        : 512MB LPDDR2                                       │
│  Wi-Fi      : 802.11 b/g/n                                      │
│  Bluetooth  : 4.2                                                │
│  USB        : 1× micro-USB (OTG)                                │
│  Vidéo      : mini-HDMI                                         │
│  GPIO       : 40 broches (non soudées)                          │
│  Prix       : ~15€                                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Idéal pour :** Projets embarqués, IoT, espace limité

### Raspberry Pi Pico (2021) - Le microcontrôleur

```
┌─────────────────────────────────────────────────────────────────┐
│                      RASPBERRY PI PICO                           │
│                                                                  │
│  ⚠️ ATTENTION : Ce n'est PAS un ordinateur !                    │
│  C'est un MICROCONTRÔLEUR (comme Arduino)                       │
│                                                                  │
│  Processeur : RP2040 (dual-core ARM Cortex-M0+, 133 MHz)        │
│  RAM        : 264KB                                              │
│  Flash      : 2MB                                                │
│  GPIO       : 26 broches multifonctions                         │
│  Interfaces : 2× SPI, 2× I2C, 2× UART, 3× ADC                   │
│  USB        : 1.1 Host/Device                                   │
│  Programmation : MicroPython, C/C++                             │
│  Prix       : ~5€ (Pico), ~7€ (Pico W avec Wi-Fi)               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Idéal pour :** Électronique, temps réel, projets simples

### Tableau comparatif

| Modèle | CPU | RAM | Wi-Fi | USB 3 | Prix | Usage |
|--------|-----|-----|-------|-------|------|-------|
| Pi 5 | A76 4×2.4GHz | 4/8GB | ac | Oui | 60-80€ | Puissance max |
| Pi 4 | A72 4×1.8GHz | 1-8GB | ac | Oui | 35-75€ | Polyvalent |
| Pi 3B+ | A53 4×1.4GHz | 1GB | ac | Non | 35€ | Léger |
| Zero 2W | A53 4×1GHz | 512MB | n | Non | 15€ | Compact |
| Pico | M0+ 2×133MHz | 264KB | W variant | Non | 5€ | Embarqué |

---

## 4. Architecture et composants

### Schéma d'un Raspberry Pi 4

```
        ┌─────────────────────────────────────────────────────────┐
        │                                                         │
   USB-C│ ○                                              ┌──────┐ │
(Power) │                                                │ GPIO │ │
        │  ┌──────────────────────────────────────────┐  │  40  │ │
        │  │                                          │  │ pins │ │
   HDMI │  │                                          │  └──────┘ │
   ○ ○  │  │              PROCESSEUR                  │           │
        │  │               BCM2711                    │  ┌──────┐ │
  Audio │  │                                          │  │Camera│ │
   ○    │  │              + GPU + RAM                 │  │ Port │ │
        │  │                                          │  └──────┘ │
        │  └──────────────────────────────────────────┘           │
        │                                                         │
   USB  │  ┌────┐ ┌────┐                              ┌──────┐   │
   2.0  │  │USB │ │USB │                              │Displa│   │
   ○ ○  │  │3.0 │ │3.0 │                              │y Port│   │
        │  └────┘ └────┘                              └──────┘   │
   USB  │                                                        │
   3.0  │  ┌────────────────┐    ┌──────────┐   ┌─────────────┐  │
   ○ ○  │  │    Ethernet    │    │ microSD  │   │  Bluetooth  │  │
        │  │    (Gigabit)   │    │   Slot   │   │   Wi-Fi     │  │
        │  └────────────────┘    └──────────┘   └─────────────┘  │
        │                                                         │
        └─────────────────────────────────────────────────────────┘
```

### Composants principaux

#### 1. Processeur (SoC - System on Chip)

Le **SoC Broadcom** intègre :
- **CPU** : Processeur ARM (Cortex-A72 sur Pi 4)
- **GPU** : VideoCore pour le graphisme
- **RAM** : Mémoire vive (jusqu'à 8GB sur Pi 4/5)

```
┌─────────────────────────────────────────────┐
│              BROADCOM BCM2711               │
│  ┌─────────────────┐  ┌─────────────────┐   │
│  │   CPU ARM       │  │   GPU VideoCore │   │
│  │   Cortex-A72    │  │   VI            │   │
│  │   4 cœurs       │  │                 │   │
│  │   1.8 GHz       │  │   500 MHz       │   │
│  └─────────────────┘  └─────────────────┘   │
│  ┌─────────────────────────────────────┐    │
│  │           LPDDR4 RAM                │    │
│  │       1GB / 2GB / 4GB / 8GB         │    │
│  └─────────────────────────────────────┘    │
└─────────────────────────────────────────────┘
```

#### 2. GPIO (General Purpose Input/Output)

**40 broches** permettant de connecter des composants électroniques :

```
        3.3V  (1) (2)  5V
   GPIO 2/SDA  (3) (4)  5V
   GPIO 3/SCL  (5) (6)  GND
       GPIO 4  (7) (8)  GPIO 14/TXD
         GND  (9) (10) GPIO 15/RXD
      GPIO 17 (11) (12) GPIO 18/PWM0
      GPIO 27 (13) (14) GND
      GPIO 22 (15) (16) GPIO 23
        3.3V (17) (18) GPIO 24
GPIO 10/MOSI (19) (20) GND
 GPIO 9/MISO (21) (22) GPIO 25
GPIO 11/SCLK (23) (24) GPIO 8/CE0
         GND (25) (26) GPIO 7/CE1
  GPIO 0/ID_SD(27) (28) GPIO 1/ID_SC
       GPIO 5 (29) (30) GND
       GPIO 6 (31) (32) GPIO 12/PWM0
  GPIO 13/PWM1(33) (34) GND
GPIO 19/MISO (35) (36) GPIO 16
      GPIO 26 (37) (38) GPIO 20/MOSI
         GND (39) (40) GPIO 21/SCLK
```

**Types de broches :**
- **Alimentation** : 3.3V, 5V, GND (masse)
- **GPIO** : Broches programmables (entrée/sortie)
- **I2C** : Communication série (SDA, SCL)
- **SPI** : Communication rapide (MOSI, MISO, SCLK, CE0, CE1)
- **UART** : Communication série (TX, RX)
- **PWM** : Modulation de largeur d'impulsion

#### 3. Connectivité

| Port | Usage |
|------|-------|
| **USB-C** | Alimentation (5V, 3A minimum) |
| **USB 3.0** (bleu) | Périphériques rapides (SSD, clé USB) |
| **USB 2.0** (noir) | Clavier, souris, autres périphériques |
| **micro-HDMI** | Sortie vidéo (jusqu'à 4K60) |
| **Ethernet RJ45** | Réseau filaire (Gigabit) |
| **microSD** | Stockage système |
| **Audio jack** | Sortie audio analogique |
| **CSI** | Caméra Raspberry Pi |
| **DSI** | Écran tactile officiel |

#### 4. Stockage

Le Raspberry Pi utilise une **carte microSD** pour le stockage :

```
┌─────────────────────────────────────────────┐
│           CARTE microSD RECOMMANDÉE         │
│                                             │
│  Capacité : 16GB minimum (32GB recommandé)  │
│  Classe   : A2 (optimisée pour applications)│
│  Vitesse  : U3 / V30                        │
│                                             │
│  Marques recommandées :                     │
│  • SanDisk Extreme                          │
│  • Samsung EVO Plus                         │
│  • Kingston Canvas Go! Plus                 │
│                                             │
└─────────────────────────────────────────────┘
```

**Alternatives de stockage (Pi 4/5) :**
- SSD USB 3.0 (plus rapide et fiable)
- NVMe via HAT (Pi 5)
- Boot réseau (PXE)

---

## 5. Cas d'usage et possibilités

### 1. Station de travail légère

```
┌─────────────────────────────────────────┐
│  • Navigation web                       │
│  • Bureautique (LibreOffice)           │
│  • Programmation (VS Code, Thonny)     │
│  • Apprentissage Linux                  │
│  • PC secondaire économique             │
└─────────────────────────────────────────┘
```

### 2. Serveur domestique

```
┌─────────────────────────────────────────┐
│  • Pi-hole : Bloqueur de publicités DNS │
│  • NextCloud : Cloud personnel          │
│  • Plex/Jellyfin : Serveur multimédia   │
│  • Home Assistant : Domotique           │
│  • WireGuard : VPN personnel            │
│  • Samba : Partage de fichiers          │
└─────────────────────────────────────────┘
```

### 3. Média Center

```
┌─────────────────────────────────────────┐
│  • Kodi / OSMC / LibreELEC              │
│  • Lecture 4K                           │
│  • Netflix, YouTube, Prime Video        │
│  • Musique (Volumio, moOde)             │
│  • Photos et diaporamas                 │
└─────────────────────────────────────────┘
```

### 4. Retrogaming

```
┌─────────────────────────────────────────┐
│  • RetroPie / Batocera / RecalBox       │
│  • Émulation : NES, SNES, N64, PS1,     │
│                GB, GBA, Mega Drive...   │
│  • Borne d'arcade DIY                   │
│  • Manettes USB/Bluetooth               │
└─────────────────────────────────────────┘
```

### 5. Domotique et IoT

```
┌─────────────────────────────────────────┐
│  • Home Assistant                       │
│  • Contrôle lumières, chauffage         │
│  • Capteurs de température, humidité    │
│  • Caméras de surveillance              │
│  • Intégration Alexa, Google Home       │
│  • Automatisations                      │
└─────────────────────────────────────────┘
```

### 6. Projets électroniques

```
┌─────────────────────────────────────────┐
│  • Station météo                        │
│  • Robot autonome                       │
│  • Système d'arrosage automatique       │
│  • Compteur de passage                  │
│  • Miroir connecté (Magic Mirror)       │
│  • Horloge LED                          │
└─────────────────────────────────────────┘
```

### 7. Éducation

```
┌─────────────────────────────────────────┐
│  • Apprentissage de Python              │
│  • Scratch pour les enfants             │
│  • Électronique et GPIO                 │
│  • Administration système Linux         │
│  • Réseaux et sécurité                  │
└─────────────────────────────────────────┘
```

---

## 6. Raspberry Pi vs Arduino

### Comparaison fondamentale

| Aspect | Raspberry Pi | Arduino |
|--------|--------------|---------|
| **Type** | Ordinateur (SBC) | Microcontrôleur |
| **OS** | Linux, Windows IoT | Pas d'OS (bare metal) |
| **CPU** | ARM multi-cœurs (GHz) | ATmega/ARM (MHz) |
| **RAM** | 512MB - 8GB | 2KB - 256KB |
| **Stockage** | microSD (Go) | Flash (Ko) |
| **Langage** | Python, C, Java, tout | C/C++ principalement |
| **Démarrage** | ~20 secondes | Instantané |
| **Consommation** | 3-15W | 50-200mW |
| **Prix** | 5-80€ | 3-50€ |

### Quand choisir quoi ?

```
┌─────────────────────────────────────────────────────────────────┐
│                    CHOISIR RASPBERRY PI SI :                     │
├─────────────────────────────────────────────────────────────────┤
│  ✓ Besoin d'un système d'exploitation                           │
│  ✓ Traitement d'images ou de vidéos                             │
│  ✓ Connexion Internet / réseau                                  │
│  ✓ Interface graphique                                          │
│  ✓ Base de données                                              │
│  ✓ Calculs complexes                                            │
│  ✓ Machine learning                                              │
│  ✓ Serveur web                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    CHOISIR ARDUINO SI :                          │
├─────────────────────────────────────────────────────────────────┤
│  ✓ Tâche simple et répétitive                                   │
│  ✓ Temps réel strict                                            │
│  ✓ Faible consommation électrique                               │
│  ✓ Démarrage instantané                                         │
│  ✓ Lecture de capteurs analogiques                              │
│  ✓ Coût minimal                                                 │
│  ✓ Projet embarqué autonome                                     │
└─────────────────────────────────────────────────────────────────┘
```

### Ils peuvent travailler ensemble !

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│  ┌─────────────┐    I2C / UART / USB    ┌─────────────┐         │
│  │             │ ◄──────────────────────►│             │         │
│  │ RASPBERRY   │                         │   ARDUINO   │         │
│  │     PI      │   "Cerveau"             │             │         │
│  │             │   Traitement            │  "Muscles"  │         │
│  │  - Réseau   │   Décisions             │  - Capteurs │         │
│  │  - Interface│                         │  - Moteurs  │         │
│  │  - Stockage │                         │  - Temps réel│        │
│  └─────────────┘                         └─────────────┘         │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 7. Matériel nécessaire pour démarrer

### Kit minimal

| Composant | Description | Prix estimé |
|-----------|-------------|-------------|
| **Raspberry Pi 4 4GB** | Carte principale | ~55€ |
| **Alimentation USB-C** | 5V 3A officielle | ~10€ |
| **Carte microSD 32GB** | Classe A2 recommandée | ~10€ |
| **Câble micro-HDMI** | Vers HDMI standard | ~8€ |
| **Boîtier** | Protection et refroidissement | ~10€ |
| | **TOTAL** | **~93€** |

### Optionnel mais recommandé

| Composant | Usage |
|-----------|-------|
| Clavier USB | Configuration initiale |
| Souris USB | Navigation |
| Câble Ethernet | Connexion réseau stable |
| Dissipateurs thermiques | Refroidissement passif |
| Ventilateur | Refroidissement actif |

### Pour les projets électroniques

```
┌─────────────────────────────────────────────────────────────────┐
│                    KIT ÉLECTRONIQUE DE BASE                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  • Breadboard (plaque d'essai) 830 points                       │
│  • Kit de câbles Dupont (40× M-M, 40× M-F, 40× F-F)            │
│  • LED (10× rouge, 10× vert, 10× jaune)                         │
│  • Résistances (220Ω, 1kΩ, 10kΩ) - 10 de chaque                │
│  • Boutons poussoirs (5×)                                       │
│  • Potentiomètres (2×)                                          │
│  • Condensateurs (divers)                                       │
│  • Transistors (2N2222, BC547)                                  │
│  • Buzzer                                                       │
│                                                                  │
│  Prix : ~15-25€ en kit                                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Capteurs populaires

| Capteur | Fonction | Prix |
|---------|----------|------|
| DHT22 | Température + Humidité | ~5€ |
| HC-SR04 | Distance (ultrasons) | ~2€ |
| PIR | Mouvement | ~2€ |
| BMP280 | Pression + Température | ~3€ |
| MQ-2 | Gaz/Fumée | ~3€ |
| LDR | Luminosité | ~1€ |
| Joystick | Entrée analogique | ~2€ |

---

## 8. Écosystème et communauté

### Ressources officielles

| Ressource | URL | Description |
|-----------|-----|-------------|
| **Site officiel** | raspberrypi.com | Actualités, documentation |
| **Documentation** | raspberrypi.com/documentation | Guides complets |
| **Forum** | forums.raspberrypi.com | Questions/réponses |
| **GitHub** | github.com/raspberrypi | Code source |
| **Magazine** | magpi.raspberrypi.com | The MagPi (gratuit en PDF) |

### Communauté francophone

- **Forum Français** : raspberrypi-france.fr
- **Framboise 314** : framboise314.fr (tutoriels)
- **MCHobby** : wiki.mchobby.be (tutoriels et composants)

### HATs et accessoires

**HAT** = Hardware Attached on Top

```
┌─────────────────────────────────────────────────────────────────┐
│                      HATS POPULAIRES                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Sense HAT          │ Capteurs, LED matrix, joystick            │
│  PoE HAT            │ Alimentation via Ethernet                 │
│  HiFiBerry          │ Sortie audio haute qualité                │
│  Camera HAT         │ Module caméra additionnel                 │
│  Motor HAT          │ Contrôle de moteurs                       │
│  GPS HAT            │ Localisation                              │
│  Cluster HAT        │ Gestion de Pi Zero                        │
│  NVMe HAT           │ Stockage SSD rapide (Pi 5)                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Systèmes d'exploitation disponibles

| OS | Usage |
|----|-------|
| **Raspberry Pi OS** | Usage général (officiel) |
| **Ubuntu** | Serveur ou desktop |
| **RetroPie** | Retrogaming |
| **LibreELEC** | Média center (Kodi) |
| **Home Assistant OS** | Domotique |
| **OctoPrint** | Impression 3D |
| **Pi-hole** | Bloqueur de pubs DNS |
| **DietPi** | OS ultra-léger |

---

## Récapitulatif du Module 1

### Points clés

| Concept | À retenir |
|---------|-----------|
| **Raspberry Pi** | Ordinateur complet de la taille d'une carte de crédit |
| **Modèle recommandé** | Pi 4 (4GB) pour débuter, Pi 5 pour la puissance |
| **GPIO** | 40 broches pour connecter des composants |
| **OS** | Raspberry Pi OS (basé sur Debian Linux) |
| **Différence avec Arduino** | Ordinateur vs Microcontrôleur |
| **Budget démarrage** | ~100€ avec accessoires essentiels |

### Ce que vous allez apprendre

1. Installer et configurer votre Raspberry Pi
2. Maîtriser les commandes Linux
3. Programmer les GPIO avec Python
4. Connecter des capteurs et actionneurs
5. Créer des projets réseau et IoT
6. Construire des projets avancés

---

**Prochain module :** Installation et Configuration - Préparons votre Raspberry Pi pour l'aventure !
