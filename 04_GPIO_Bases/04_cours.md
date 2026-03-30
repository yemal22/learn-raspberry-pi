# Module 4 : GPIO - Les Bases

## Table des matières

1. [Introduction aux GPIO](#1-introduction-aux-gpio)
2. [Le brochage du Raspberry Pi](#2-le-brochage-du-raspberry-pi)
3. [Électronique de base](#3-électronique-de-base)
4. [Matériel nécessaire](#4-matériel-nécessaire)
5. [Premier circuit : allumer une LED](#5-premier-circuit--allumer-une-led)
6. [Programmer avec gpiozero](#6-programmer-avec-gpiozero)
7. [Programmer avec RPi.GPIO](#7-programmer-avec-rpigpio)
8. [Lire un bouton poussoir](#8-lire-un-bouton-poussoir)
9. [Résistances pull-up et pull-down](#9-résistances-pull-up-et-pull-down)
10. [Problème du rebond (debounce)](#10-problème-du-rebond-debounce)
11. [PWM - Modulation de largeur d'impulsion](#11-pwm---modulation-de-largeur-dimpulsion)
12. [Projets pratiques](#12-projets-pratiques)
13. [Exercices](#13-exercices)

---

## 1. Introduction aux GPIO

### Qu'est-ce que GPIO ?

**GPIO** signifie **General Purpose Input/Output** (Entrées/Sorties à usage général). Ce sont des broches physiques sur le Raspberry Pi que vous pouvez contrôler par programmation pour :

- **Sortie** : envoyer un signal électrique (allumer une LED, activer un moteur)
- **Entrée** : lire un signal électrique (état d'un bouton, valeur d'un capteur)

```
┌──────────────────────────────────────────────────┐
│                 RASPBERRY PI                      │
│                                                   │
│  ┌──────────────────────────────────────────┐    │
│  │              Processeur                   │    │
│  │         (Programme Python)                │    │
│  └──────────────────┬───────────────────────┘    │
│                     │                             │
│                     ▼                             │
│  ┌──────────────────────────────────────────┐    │
│  │               GPIO                        │    │
│  │  [3.3V][5V][GND][Pin2][Pin3]...          │    │
│  └───────┬────────────────────────┬─────────┘    │
└──────────┼────────────────────────┼──────────────┘
           │                        │
           ▼                        ▼
      ┌────────┐              ┌──────────┐
      │  LED   │              │  Bouton  │
      │(sortie)│              │ (entrée) │
      └────────┘              └──────────┘
```

### Pourquoi c'est révolutionnaire ?

Avant le Raspberry Pi, pour contrôler des composants électroniques, il fallait :
- Un microcontrôleur dédié (Arduino, PIC)
- Des connaissances en électronique embarquée
- Du matériel de programmation spécialisé

Le Raspberry Pi combine :
- Un ordinateur complet (Linux, Python)
- Des GPIO faciles à programmer
- Une communauté immense
- Un coût très accessible

### Attention : les tensions !

**CRITICAL** : Le Raspberry Pi fonctionne en **3.3V** pour les GPIO.

| Tension | Sécurité |
|---------|----------|
| 0V - 3.3V | ✅ Sûr pour GPIO |
| 5V | ⚠️ Alimentation seulement |
| > 3.3V sur GPIO | ❌ **DANGER** - Peut griller le Pi |

**Ne jamais** :
- Connecter du 5V directement sur un GPIO
- Dépasser 16mA par broche GPIO
- Court-circuiter 3.3V et GND

---

## 2. Le brochage du Raspberry Pi

### Vue d'ensemble des 40 broches

Le connecteur GPIO comprend 40 broches disposées en 2 rangées de 20 :

```
                    Raspberry Pi (vue du dessus)
                    ---------------------------
                         USB Ports ici
┌──────────────────────────────────────────────────────────────┐
│  ┌────────────────────────────────────────────────────────┐  │
│  │  1   2   3   4   5   6   7   8   9  10  11  12 ... 39 40│  │
│  │  o   o   o   o   o   o   o   o   o   o   o   o      o o│  │
│  │  ●   ●   ●   ●   ●   ●   ●   ●   ●   ●   ●   ●      ● ●│  │
│  └────────────────────────────────────────────────────────┘  │
│                          GPIO Header                          │
└──────────────────────────────────────────────────────────────┘
        Ethernet                                    Port CSI
```

### Schéma détaillé du brochage

```
┌─────────────────────────────────────────────────────────┐
│                    BROCHAGE GPIO                         │
│              (Raspberry Pi 4/3/2/Zero)                   │
├──────────┬────────────────────────────────┬─────────────┤
│  Broche  │        Fonction                │   Broche    │
├──────────┼────────────────────────────────┼─────────────┤
│    1     │  3.3V (alimentation)           │     2       │  5V
│    3     │  GPIO 2 (SDA1, I2C)            │     4       │  5V
│    5     │  GPIO 3 (SCL1, I2C)            │     6       │  GND
│    7     │  GPIO 4                         │     8       │  GPIO 14 (TXD)
│    9     │  GND                            │    10       │  GPIO 15 (RXD)
│   11     │  GPIO 17                        │    12       │  GPIO 18 (PWM0)
│   13     │  GPIO 27                        │    14       │  GND
│   15     │  GPIO 22                        │    16       │  GPIO 23
│   17     │  3.3V                           │    18       │  GPIO 24
│   19     │  GPIO 10 (MOSI, SPI)           │    20       │  GND
│   21     │  GPIO 9 (MISO, SPI)            │    22       │  GPIO 25
│   23     │  GPIO 11 (SCLK, SPI)           │    24       │  GPIO 8 (CE0)
│   25     │  GND                            │    26       │  GPIO 7 (CE1)
│   27     │  GPIO 0 (ID_SD, EEPROM)        │    28       │  GPIO 1 (ID_SC)
│   29     │  GPIO 5                         │    30       │  GND
│   31     │  GPIO 6                         │    32       │  GPIO 12 (PWM0)
│   33     │  GPIO 13 (PWM1)                │    34       │  GND
│   35     │  GPIO 19 (MISO)                │    36       │  GPIO 16
│   37     │  GPIO 26                        │    38       │  GPIO 20 (MOSI)
│   39     │  GND                            │    40       │  GPIO 21 (SCLK)
└──────────┴────────────────────────────────┴─────────────┘
```

### Types de broches

| Type | Description | Utilisation |
|------|-------------|-------------|
| **3.3V** | Alimentation 3.3V | Alimenter des composants basse tension |
| **5V** | Alimentation 5V | Alimenter des composants (attention !) |
| **GND** | Masse (Ground) | Référence 0V, fermer les circuits |
| **GPIO** | Entrée/Sortie | Contrôler/lire des signaux |
| **I2C** | GPIO 2 (SDA), GPIO 3 (SCL) | Communication I2C |
| **SPI** | GPIO 10, 9, 11, 8, 7 | Communication SPI |
| **UART** | GPIO 14 (TX), GPIO 15 (RX) | Communication série |
| **PWM** | GPIO 12, 13, 18, 19 | Signaux PWM matériels |

### Numérotation : BCM vs BOARD

Il existe deux façons de numéroter les broches :

**BCM (Broadcom)** - Numéro du GPIO sur le processeur :
```python
# Utilise le numéro GPIO (BCM)
GPIO.setmode(GPIO.BCM)
GPIO.setup(17, GPIO.OUT)  # GPIO17 = broche physique 11
```

**BOARD** - Numéro de la broche physique :
```python
# Utilise le numéro de la broche physique
GPIO.setmode(GPIO.BOARD)
GPIO.setup(11, GPIO.OUT)  # Broche 11 = GPIO17
```

**Recommandation** : Utilisez **BCM** car c'est le standard dans la documentation et la bibliothèque gpiozero.

### Consulter le brochage

```bash
# Afficher le schéma de brochage
pinout
```

Ou visitez : https://pinout.xyz

---

## 3. Électronique de base

### La loi d'Ohm

La relation fondamentale de l'électronique :

```
V = R × I

V = tension (Volts)
R = résistance (Ohms, Ω)
I = courant (Ampères)
```

**Exemple** : Une LED rouge typique nécessite ~2V et 20mA
```
Tension GPIO = 3.3V
Tension LED = 2.0V
Chute résistance = 3.3 - 2.0 = 1.3V
Courant souhaité = 0.02A (20mA)

R = V / I = 1.3 / 0.02 = 65Ω

→ Utilisez une résistance de 100Ω ou 220Ω (standard)
```

### Les composants de base

#### LED (Light Emitting Diode)

```
         Anode (+)     Cathode (-)
            │              │
            │    ┌─────┐   │
      ──────┼────┤ LED ├───┼──────
            │    └─────┘   │
            │              │
         (patte           (patte
          longue)         courte)
```

- La LED est **polarisée** : le sens compte
- Anode (long) → côté + (GPIO)
- Cathode (court) → côté - (GND)
- **Toujours** mettre une résistance en série

#### Résistance

```
       ┌─────────────────┐
   ────┤                 ├────
       │  ████ ████ ████ │
       └─────────────────┘
           Code couleur
```

**Code couleur de résistance** :
| Couleur | Chiffre | Multiplicateur |
|---------|---------|----------------|
| Noir | 0 | ×1 |
| Marron | 1 | ×10 |
| Rouge | 2 | ×100 |
| Orange | 3 | ×1k |
| Jaune | 4 | ×10k |
| Vert | 5 | ×100k |
| Bleu | 6 | ×1M |
| Violet | 7 | |
| Gris | 8 | |
| Blanc | 9 | |
| Or | | ±5% |
| Argent | | ±10% |

**Exemple : Rouge-Rouge-Marron-Or**
= 22 × 10 = 220Ω (±5%)

#### Bouton poussoir

```
        ┌───────────┐
    1 ──┤           ├── 2
        │   ┌───┐   │
        │   │   │   │     Appuyer connecte
    3 ──┤   └───┘   ├── 4   1-3 et 2-4
        └───────────┘

     1───────3
        │
       / \    ← Contact
        │
     2───────4
```

- Normalement ouvert (NO) : circuit ouvert au repos
- Appuyer ferme le circuit

### La breadboard (plaque d'essai)

```
┌─────────────────────────────────────────────┐
│  + ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● + │  ← Rails d'alimentation
│  - ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● - │    (connectés horizontalement)
├─────────────────────────────────────────────┤
│                                             │
│  a ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │
│  b ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │  ← Colonnes (connectées
│  c ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │    verticalement a-e)
│  d ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │
│  e ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │
│    ─────────────────────────────────        │  ← Gouttière centrale
│  f ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │
│  g ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │  ← Colonnes (connectées
│  h ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │    verticalement f-j)
│  i ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │
│  j ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●       │
│                                             │
├─────────────────────────────────────────────┤
│  + ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● + │
│  - ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● - │
└─────────────────────────────────────────────┘
    1 2 3 4 5 6 7 8 9 ...            ... 30
              Numéros de colonnes
```

**Connexions internes** :
- Rails + et - : connectés sur toute la longueur
- Colonnes a-e : connectées verticalement
- Colonnes f-j : connectées verticalement
- La gouttière isole a-e de f-j

---

## 4. Matériel nécessaire

### Kit de base recommandé

| Composant | Quantité | Description |
|-----------|----------|-------------|
| LED | 10+ | Différentes couleurs (rouge, vert, jaune) |
| Résistances 220Ω | 20 | Pour LED |
| Résistances 10kΩ | 10 | Pour pull-up/pull-down |
| Résistances 1kΩ | 10 | Usage général |
| Boutons poussoirs | 5 | Tactiles, pour breadboard |
| Breadboard | 1 | 830 points minimum |
| Câbles Dupont M-M | 40 | Mâle-Mâle |
| Câbles Dupont M-F | 20 | Mâle-Femelle |
| Câbles Dupont F-F | 20 | Femelle-Femelle |

### Câbles Dupont

```
M-M (Mâle-Mâle)     M-F (Mâle-Femelle)    F-F (Femelle-Femelle)
    ┬───────┬           ┬───────╥           ╥───────╥
    │       │           │       ║           ║       ║
    ◯       ◯           ◯       ║           ║       ║

Breadboard ↔ Breadboard   GPIO ↔ Breadboard   GPIO ↔ Capteur
```

### Extension : T-Cobbler

Le T-Cobbler est un adaptateur qui facilite les connexions :

```
      Raspberry Pi
           │
           │ nappe plate
           │
    ┌──────┴──────┐
    │  T-Cobbler  │
    └──┬──────┬───┘
       │      │
  Breadboard (broches numérotées)
```

---

## 5. Premier circuit : allumer une LED

### Schéma du circuit

```
                Raspberry Pi
               ┌────────────┐
               │            │
    GPIO 17 ───┤ Pin 11     │
               │            │
       GND ────┤ Pin 6      │
               │            │
               └────────────┘
                     │
                     │
    GPIO 17 ─────────┼───────────────────────►
                     │
                     │        ┌────────┐
                     ├────────┤ 220Ω  ├────┬────────────►
                     │        └────────┘    │
                     │                       │
                     │                   ┌───┴───┐
                     │                   │  LED  │
                     │                   │ Anode │
                     │                   └───┬───┘
                     │                       │
       GND ──────────┼───────────────────────┼────────────►
                     │                       │
                     └───────────────────────┘
```

### Montage sur breadboard

```
     GPIO 17 (Pin 11)
           │
           ▼
    ┌──────●──────┐
    │  Breadboard │
    │             │
    │    220Ω     │
    │   ┌─────┐   │
    │ ──┤█████├── │  Colonne 5
    │   └─────┘   │
    │      │      │
    │   ┌──┴──┐   │
    │   │ LED │   │  Anode (long) col 5
    │   └──┬──┘   │  Cathode (court) col 6
    │      │      │
    │   ───●───   │  Colonne 6
    │      │      │
    └──────┼──────┘
           │
           ▼
        GND (Pin 6)
```

### Test manuel

Avant de programmer, testons que le circuit fonctionne :

```bash
# Exporter le GPIO 17
echo "17" | sudo tee /sys/class/gpio/export

# Le configurer en sortie
echo "out" | sudo tee /sys/class/gpio/gpio17/direction

# Allumer la LED
echo "1" | sudo tee /sys/class/gpio/gpio17/value

# Éteindre la LED
echo "0" | sudo tee /sys/class/gpio/gpio17/value

# Libérer le GPIO
echo "17" | sudo tee /sys/class/gpio/unexport
```

---

## 6. Programmer avec gpiozero

### Présentation de gpiozero

**gpiozero** est une bibliothèque Python moderne et simple pour contrôler les GPIO. Elle est préinstallée sur Raspberry Pi OS.

Avantages :
- Syntaxe simple et intuitive
- Objets orientés composants (LED, Button, etc.)
- Gestion automatique du nettoyage
- Excellente documentation

### Installation (si nécessaire)

```bash
sudo apt update
sudo apt install python3-gpiozero
```

### Premier programme : LED clignotante

```python
#!/usr/bin/env python3
"""
led_blink.py - Fait clignoter une LED
Circuit : LED + 220Ω entre GPIO 17 et GND
"""

from gpiozero import LED
from time import sleep

# Créer un objet LED sur GPIO 17
led = LED(17)

print("La LED va clignoter. Ctrl+C pour arrêter.")

try:
    while True:
        led.on()      # Allumer
        sleep(1)      # Attendre 1 seconde
        led.off()     # Éteindre
        sleep(1)      # Attendre 1 seconde

except KeyboardInterrupt:
    print("\nArrêt du programme")
```

Exécution :
```bash
python3 led_blink.py
```

### Méthode blink()

gpiozero fournit une méthode automatique :

```python
from gpiozero import LED
from signal import pause

led = LED(17)

# Clignoter : 1s allumé, 1s éteint
led.blink(on_time=1, off_time=1)

# Le programme attend indéfiniment
pause()
```

### Contrôle de plusieurs LED

```python
from gpiozero import LED
from time import sleep

# LEDs sur GPIO 17, 27, 22
led_rouge = LED(17)
led_vert = LED(27)
led_bleu = LED(22)

# Chenillard
leds = [led_rouge, led_vert, led_bleu]

while True:
    for led in leds:
        led.on()
        sleep(0.3)
        led.off()
```

### LEDBOARD pour groupes de LED

```python
from gpiozero import LEDBoard
from time import sleep

# Groupe de LEDs
leds = LEDBoard(17, 27, 22)

# Toutes allumées
leds.on()
sleep(1)

# Toutes éteintes
leds.off()
sleep(1)

# Clignoter ensemble
leds.blink()
```

### LED avec luminosité variable (PWM)

```python
from gpiozero import PWMLED
from time import sleep

led = PWMLED(17)

# Luminosité de 0 à 1
led.value = 0.5  # 50% luminosité

# Effet de fondu
while True:
    for i in range(0, 101, 5):
        led.value = i / 100
        sleep(0.05)
    for i in range(100, -1, -5):
        led.value = i / 100
        sleep(0.05)
```

Ou avec la méthode `pulse()` :

```python
from gpiozero import PWMLED
from signal import pause

led = PWMLED(17)
led.pulse()  # Effet de respiration automatique
pause()
```

---

## 7. Programmer avec RPi.GPIO

### Présentation de RPi.GPIO

**RPi.GPIO** est la bibliothèque historique. Plus bas niveau que gpiozero, elle offre plus de contrôle mais demande plus de code.

### Installation (si nécessaire)

```bash
sudo apt install python3-rpi.gpio
```

### Structure de base

```python
import RPi.GPIO as GPIO
import time

# Configuration
GPIO.setmode(GPIO.BCM)        # Numérotation BCM
GPIO.setwarnings(False)       # Désactiver les warnings

# Configurer GPIO 17 en sortie
GPIO.setup(17, GPIO.OUT)

try:
    while True:
        GPIO.output(17, GPIO.HIGH)  # Allumer
        time.sleep(1)
        GPIO.output(17, GPIO.LOW)   # Éteindre
        time.sleep(1)

except KeyboardInterrupt:
    print("Arrêt")

finally:
    GPIO.cleanup()  # IMPORTANT : libérer les GPIO
```

### Différences avec gpiozero

| Aspect | gpiozero | RPi.GPIO |
|--------|----------|----------|
| Complexité | Simple | Plus complexe |
| Abstraction | Orienté composant | Orienté GPIO |
| Nettoyage | Automatique | Manual (cleanup) |
| PWM | PWMLED facile | Setup manuel |
| Callbacks | Élégants | Plus basiques |

### Configuration des GPIO

```python
import RPi.GPIO as GPIO

# Choix de la numérotation
GPIO.setmode(GPIO.BCM)    # Par numéro GPIO
# ou
GPIO.setmode(GPIO.BOARD)  # Par numéro de broche

# Configurer en sortie
GPIO.setup(17, GPIO.OUT)
GPIO.setup(17, GPIO.OUT, initial=GPIO.HIGH)  # État initial

# Configurer en entrée
GPIO.setup(18, GPIO.IN)
GPIO.setup(18, GPIO.IN, pull_up_down=GPIO.PUD_UP)    # Pull-up interne
GPIO.setup(18, GPIO.IN, pull_up_down=GPIO.PUD_DOWN)  # Pull-down interne

# Configurer plusieurs GPIO
GPIO.setup([17, 27, 22], GPIO.OUT)
```

### Contrôle des sorties

```python
# Mettre à HIGH (3.3V)
GPIO.output(17, GPIO.HIGH)
GPIO.output(17, True)
GPIO.output(17, 1)

# Mettre à LOW (0V)
GPIO.output(17, GPIO.LOW)
GPIO.output(17, False)
GPIO.output(17, 0)

# Plusieurs à la fois
GPIO.output([17, 27, 22], GPIO.HIGH)
GPIO.output([17, 27, 22], [True, False, True])
```

### Lecture des entrées

```python
# Lire l'état d'un GPIO
etat = GPIO.input(18)

if etat == GPIO.HIGH:
    print("Le GPIO 18 est à HIGH")
else:
    print("Le GPIO 18 est à LOW")
```

### PWM avec RPi.GPIO

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(17, GPIO.OUT)

# Créer un objet PWM (pin, fréquence en Hz)
pwm = GPIO.PWM(17, 100)  # 100 Hz

# Démarrer avec 50% de duty cycle
pwm.start(50)

try:
    while True:
        # Faire varier la luminosité
        for dc in range(0, 101, 5):
            pwm.ChangeDutyCycle(dc)
            time.sleep(0.05)
        for dc in range(100, -1, -5):
            pwm.ChangeDutyCycle(dc)
            time.sleep(0.05)

except KeyboardInterrupt:
    pass

pwm.stop()
GPIO.cleanup()
```

### Nettoyage obligatoire

```python
# À la fin du programme
GPIO.cleanup()       # Nettoie tous les GPIO utilisés

# Ou nettoyer un GPIO spécifique
GPIO.cleanup(17)

# Ou plusieurs
GPIO.cleanup([17, 27, 22])
```

**Important** : Toujours appeler `cleanup()` pour :
- Libérer les GPIO pour d'autres programmes
- Éviter les messages d'erreur au redémarrage
- Remettre les GPIO en mode entrée (sécurité)

---

## 8. Lire un bouton poussoir

### Schéma du circuit (avec pull-down externe)

```
         Raspberry Pi
        ┌────────────┐
        │            │
 3.3V ──┤ Pin 1      │
        │            │
GPIO 18 ┤ Pin 12     │
        │            │
  GND ──┤ Pin 6      │
        │            │
        └────────────┘

                    3.3V
                      │
                      │
              ┌───────┴───────┐
              │    Bouton     │
              └───────┬───────┘
                      │
                      ├──────────── GPIO 18
                      │
                   ┌──┴──┐
                   │ 10kΩ│ (pull-down)
                   └──┬──┘
                      │
                      ▼
                     GND
```

### Lecture basique avec gpiozero

```python
from gpiozero import Button
from time import sleep

# Bouton sur GPIO 18
bouton = Button(18)

while True:
    if bouton.is_pressed:
        print("Bouton appuyé !")
    else:
        print("Bouton relâché")
    sleep(0.1)
```

### Utilisation des événements (callbacks)

```python
from gpiozero import Button
from signal import pause

def appui():
    print("Appuyé !")

def relache():
    print("Relâché !")

bouton = Button(18)

# Connecter les événements aux fonctions
bouton.when_pressed = appui
bouton.when_released = relache

print("En attente... (Ctrl+C pour quitter)")
pause()
```

### Exemple : LED contrôlée par bouton

```python
from gpiozero import LED, Button
from signal import pause

led = LED(17)
bouton = Button(18)

# La LED s'allume quand le bouton est appuyé
bouton.when_pressed = led.on
bouton.when_released = led.off

# Alternative : led suit l'état du bouton
# led.source = bouton

pause()
```

### Toggle (bascule)

```python
from gpiozero import LED, Button
from signal import pause

led = LED(17)
bouton = Button(18)

# Chaque appui inverse l'état de la LED
bouton.when_pressed = led.toggle

pause()
```

### Avec RPi.GPIO

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(18, GPIO.IN, pull_up_down=GPIO.PUD_DOWN)
GPIO.setup(17, GPIO.OUT)

try:
    while True:
        if GPIO.input(18) == GPIO.HIGH:
            print("Appuyé")
            GPIO.output(17, GPIO.HIGH)
        else:
            GPIO.output(17, GPIO.LOW)
        time.sleep(0.1)

except KeyboardInterrupt:
    pass

GPIO.cleanup()
```

---

## 9. Résistances pull-up et pull-down

### Le problème : état flottant

Sans résistance, quand le bouton n'est pas appuyé, le GPIO est en "état flottant" :

```
       3.3V
         │
    ┌────┴────┐
    │ Bouton  │  ← Ouvert
    └────┬────┘
         │
     GPIO ───???  ← Ni 0 ni 1, peut fluctuer !
```

L'entrée peut lire 0, 1, ou osciller de façon imprévisible.

### Solution : Résistance pull-down

Force l'état à LOW quand le bouton n'est pas appuyé :

```
       3.3V
         │
    ┌────┴────┐
    │ Bouton  │
    └────┬────┘
         │
         ├──────── GPIO ← Lit HIGH quand appuyé
         │
      ┌──┴──┐
      │ 10kΩ│  ← Pull-down
      └──┬──┘
         │
        GND ←───── Tire vers LOW quand relâché
```

| Bouton | État GPIO |
|--------|-----------|
| Appuyé | HIGH (3.3V via bouton) |
| Relâché | LOW (0V via résistance) |

### Solution : Résistance pull-up

Force l'état à HIGH quand le bouton n'est pas appuyé :

```
       3.3V
         │
      ┌──┴──┐
      │ 10kΩ│  ← Pull-up
      └──┬──┘
         │
         ├──────── GPIO ← Lit LOW quand appuyé
         │
    ┌────┴────┐
    │ Bouton  │
    └────┬────┘
         │
        GND
```

| Bouton | État GPIO |
|--------|-----------|
| Appuyé | LOW (connecté à GND) |
| Relâché | HIGH (3.3V via résistance) |

### Pull-up/down internes du Raspberry Pi

Le Raspberry Pi possède des résistances internes que vous pouvez activer :

**Avec gpiozero :**

```python
from gpiozero import Button

# Pull-up interne (active LOW = appuyé)
bouton = Button(18, pull_up=True)  # défaut

# Pull-down interne (active HIGH = appuyé)
bouton = Button(18, pull_up=False)
```

**Avec RPi.GPIO :**

```python
# Pull-up
GPIO.setup(18, GPIO.IN, pull_up_down=GPIO.PUD_UP)

# Pull-down
GPIO.setup(18, GPIO.IN, pull_up_down=GPIO.PUD_DOWN)

# Aucune (flottant)
GPIO.setup(18, GPIO.IN, pull_up_down=GPIO.PUD_OFF)
```

### Quelle configuration choisir ?

| Configuration | Avantages | Inconvénients |
|---------------|-----------|---------------|
| Pull-up | Plus courant, câblage simple | Logique inversée (appui = LOW) |
| Pull-down | Logique intuitive (appui = HIGH) | Câblage légèrement plus complexe |

**Avec gpiozero, le pull-up est géré automatiquement** et `is_pressed` retourne `True` quand le bouton est appuyé, quelle que soit la configuration physique.

---

## 10. Problème du rebond (debounce)

### Qu'est-ce que le rebond ?

Quand vous appuyez sur un bouton mécanique, le contact ne se fait pas proprement. Le métal rebondit plusieurs fois :

```
Signal idéal :          Signal réel :
     ┌────────              ┌─┐ ┌─┐ ┌────
     │                      │ │ │ │ │
─────┘                  ────┘ └─┘ └─┘

                        ← Rebonds (quelques ms)
```

Cela peut causer :
- Plusieurs détections pour un seul appui
- Compteurs qui s'incrémentent plusieurs fois
- Comportement imprévisible

### Debounce logiciel avec gpiozero

```python
from gpiozero import Button

# Ignorer les changements pendant 100ms après chaque changement
bouton = Button(18, bounce_time=0.1)

compteur = 0

def incrementer():
    global compteur
    compteur += 1
    print(f"Compteur : {compteur}")

bouton.when_pressed = incrementer
```

### Debounce manuel avec temps

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(18, GPIO.IN, pull_up_down=GPIO.PUD_UP)

dernier_temps = 0
DEBOUNCE_DELAY = 0.2  # 200ms

def callback(channel):
    global dernier_temps
    maintenant = time.time()

    if maintenant - dernier_temps > DEBOUNCE_DELAY:
        print("Appui valide !")
        dernier_temps = maintenant

GPIO.add_event_detect(18, GPIO.FALLING, callback=callback)

try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    GPIO.cleanup()
```

### Debounce par interruption avec RPi.GPIO

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(18, GPIO.IN, pull_up_down=GPIO.PUD_UP)

def callback(channel):
    print("Bouton appuyé !")

# bouncetime en millisecondes
GPIO.add_event_detect(18, GPIO.FALLING,
                      callback=callback,
                      bouncetime=200)

try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    GPIO.cleanup()
```

### Debounce matériel (condensateur)

Solution physique avec un condensateur :

```
       3.3V
         │
    ┌────┴────┐
    │ Bouton  │
    └────┬────┘
         │
         ├──────── GPIO
         │
      ┌──┼──┐
      │     │
    10kΩ   0.1µF  ← Condensateur
      │     │
      └──┬──┘
         │
        GND
```

Le condensateur lisse les rebonds électriquement.

---

## 11. PWM - Modulation de largeur d'impulsion

### Principe du PWM

Le PWM (Pulse Width Modulation) consiste à faire varier rapidement l'état d'un GPIO entre HIGH et LOW. La proportion de temps à HIGH s'appelle le **duty cycle** :

```
Duty Cycle 25% :
│▓▓░░░░░░│▓▓░░░░░░│▓▓░░░░░░│
  25%     75%
  ON      OFF

Duty Cycle 50% :
│▓▓▓▓░░░░│▓▓▓▓░░░░│▓▓▓▓░░░░│
  50%     50%

Duty Cycle 75% :
│▓▓▓▓▓▓░░│▓▓▓▓▓▓░░│▓▓▓▓▓▓░░│
  75%     25%
```

### Applications du PWM

| Application | Composant | Effet |
|-------------|-----------|-------|
| Luminosité LED | LED | Plus ou moins brillante |
| Vitesse moteur | Moteur DC | Plus ou moins rapide |
| Position servo | Servomoteur | Angle de rotation |
| Audio | Buzzer | Tonalité |
| Couleur LED RGB | LED RGB | Mélange de couleurs |

### PWM avec gpiozero

```python
from gpiozero import PWMLED
from time import sleep

led = PWMLED(17)

# Luminosité fixe (0 à 1)
led.value = 0.5  # 50%

# Effet de fondu
while True:
    # Allumer progressivement
    for brightness in range(0, 101):
        led.value = brightness / 100
        sleep(0.01)

    # Éteindre progressivement
    for brightness in range(100, -1, -1):
        led.value = brightness / 100
        sleep(0.01)
```

### Méthode pulse()

```python
from gpiozero import PWMLED
from signal import pause

led = PWMLED(17)

# Effet de respiration automatique
led.pulse(fade_in_time=1, fade_out_time=1)

pause()
```

### PWM avec RPi.GPIO

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(17, GPIO.OUT)

# Créer PWM : (broche, fréquence Hz)
pwm = GPIO.PWM(17, 1000)  # 1000 Hz

# Démarrer avec duty cycle initial
pwm.start(0)  # 0%

try:
    while True:
        for dc in range(0, 101, 5):
            pwm.ChangeDutyCycle(dc)
            time.sleep(0.05)
        for dc in range(100, -1, -5):
            pwm.ChangeDutyCycle(dc)
            time.sleep(0.05)
except KeyboardInterrupt:
    pass

pwm.stop()
GPIO.cleanup()
```

### LED RGB avec PWM

```python
from gpiozero import RGBLED
from time import sleep

# LED RGB : rouge=GPIO17, vert=GPIO27, bleu=GPIO22
led = RGBLED(red=17, green=27, blue=22)

# Couleurs prédéfinies
led.red = 1      # Rouge
sleep(1)
led.green = 1    # Jaune (rouge + vert)
sleep(1)
led.red = 0      # Vert
sleep(1)
led.blue = 1     # Cyan (vert + bleu)
sleep(1)

# Couleur personnalisée (R, G, B de 0 à 1)
led.color = (1, 0.5, 0)  # Orange
sleep(1)

# Cycle de couleurs
from colorzero import Color
while True:
    for hue in range(360):
        led.color = Color(h=hue/360, s=1, l=0.5)
        sleep(0.02)
```

### PWM matériel vs logiciel

Le Raspberry Pi a **2 canaux PWM matériels** (GPIO 12, 13, 18, 19). Le PWM matériel est :
- Plus précis
- N'utilise pas le CPU
- Idéal pour les servomoteurs et audio

```python
from gpiozero import LED, PWMLED
from gpiozero.pins.native import NativeFactory
from gpiozero import Device

# Forcer le PWM matériel (si disponible)
Device.pin_factory = NativeFactory()
led = PWMLED(18)  # GPIO 18 supporte PWM matériel
```

---

## 12. Projets pratiques

### Projet 1 : Feu de signalisation

```
Circuit :
- LED Rouge : GPIO 17
- LED Jaune : GPIO 27
- LED Verte : GPIO 22
- Résistances 220Ω pour chaque LED
```

```python
#!/usr/bin/env python3
"""
feu_tricolore.py - Simulation d'un feu de signalisation
"""

from gpiozero import LED
from time import sleep

# Configuration des LEDs
rouge = LED(17)
jaune = LED(27)
vert = LED(22)

def eteindre_tout():
    rouge.off()
    jaune.off()
    vert.off()

def feu_rouge(duree):
    eteindre_tout()
    rouge.on()
    print("🔴 STOP")
    sleep(duree)

def feu_jaune(duree):
    eteindre_tout()
    jaune.on()
    print("🟡 ATTENTION")
    sleep(duree)

def feu_vert(duree):
    eteindre_tout()
    vert.on()
    print("🟢 PASSEZ")
    sleep(duree)

print("Feu de signalisation - Ctrl+C pour arrêter")

try:
    while True:
        feu_rouge(5)      # Rouge pendant 5s
        feu_vert(5)       # Vert pendant 5s
        feu_jaune(2)      # Jaune pendant 2s

except KeyboardInterrupt:
    eteindre_tout()
    print("\nFeu éteint")
```

### Projet 2 : Compteur binaire avec LEDs

```
Circuit :
- 4 LEDs : GPIO 17, 27, 22, 23
- Bouton : GPIO 18
```

```python
#!/usr/bin/env python3
"""
compteur_binaire.py - Compteur binaire 4 bits avec LEDs
"""

from gpiozero import LED, Button
from signal import pause

# LEDs représentant les bits (LSB à MSB)
bits = [LED(17), LED(27), LED(22), LED(23)]
bouton = Button(18)

compteur = 0

def afficher_binaire(nombre):
    """Affiche un nombre en binaire sur les LEDs"""
    for i, led in enumerate(bits):
        if nombre & (1 << i):  # Test du bit i
            led.on()
        else:
            led.off()

    # Affichage console
    binaire = format(nombre, '04b')
    print(f"Décimal: {nombre:2d} | Binaire: {binaire}")

def incrementer():
    global compteur
    compteur = (compteur + 1) % 16  # 0-15
    afficher_binaire(compteur)

# État initial
afficher_binaire(compteur)

# Chaque appui incrémente
bouton.when_pressed = incrementer

print("Appuyez sur le bouton pour incrémenter")
print("Ctrl+C pour quitter\n")

pause()
```

### Projet 3 : Réaction au temps

```
Circuit :
- LED : GPIO 17
- Bouton : GPIO 18
```

```python
#!/usr/bin/env python3
"""
reaction.py - Jeu de temps de réaction
"""

from gpiozero import LED, Button
import time
import random

led = LED(17)
bouton = Button(18)

def jeu():
    print("\n=== Jeu de Réaction ===")
    print("Appuyez sur le bouton dès que la LED s'allume !")

    # Attente aléatoire
    attente = random.uniform(2, 5)
    time.sleep(attente)

    # Allumer la LED et mesurer le temps
    led.on()
    debut = time.time()

    # Attendre l'appui
    bouton.wait_for_press()

    fin = time.time()
    led.off()

    temps_reaction = (fin - debut) * 1000  # En millisecondes

    print(f"\nVotre temps de réaction : {temps_reaction:.0f} ms")

    if temps_reaction < 200:
        print("Excellent ! 🏆")
    elif temps_reaction < 300:
        print("Très bien ! 👍")
    elif temps_reaction < 400:
        print("Pas mal ! 😊")
    else:
        print("Continuez à vous entraîner ! 💪")

    return temps_reaction

# Jouer plusieurs parties
scores = []

print("Jeu de temps de réaction")
print("Appuyez sur Ctrl+C pour voir les résultats\n")

try:
    while True:
        input("Appuyez sur Entrée pour commencer...")
        score = jeu()
        scores.append(score)

except KeyboardInterrupt:
    print("\n\n=== Résultats ===")
    if scores:
        print(f"Parties jouées : {len(scores)}")
        print(f"Meilleur temps : {min(scores):.0f} ms")
        print(f"Temps moyen : {sum(scores)/len(scores):.0f} ms")
    led.off()
```

### Projet 4 : Lampe avec intensité variable

```
Circuit :
- LED : GPIO 17 (PWM)
- Bouton + : GPIO 18
- Bouton - : GPIO 23
```

```python
#!/usr/bin/env python3
"""
lampe_variable.py - Lampe avec intensité réglable
"""

from gpiozero import PWMLED, Button
from signal import pause

led = PWMLED(17)
bouton_plus = Button(18)
bouton_moins = Button(23)

# Luminosité initiale à 50%
luminosite = 0.5
led.value = luminosite
STEP = 0.1

def augmenter():
    global luminosite
    luminosite = min(1.0, luminosite + STEP)
    led.value = luminosite
    afficher_niveau()

def diminuer():
    global luminosite
    luminosite = max(0.0, luminosite - STEP)
    led.value = luminosite
    afficher_niveau()

def afficher_niveau():
    pourcentage = int(luminosite * 100)
    barre = '█' * (pourcentage // 10) + '░' * (10 - pourcentage // 10)
    print(f"\rLuminosité: [{barre}] {pourcentage:3d}%", end='')

bouton_plus.when_pressed = augmenter
bouton_moins.when_pressed = diminuer

print("Lampe avec intensité variable")
print("Bouton + : augmenter, Bouton - : diminuer\n")
afficher_niveau()

pause()
```

### Projet 5 : Code Morse

```python
#!/usr/bin/env python3
"""
morse.py - Transmission en code Morse avec LED
"""

from gpiozero import LED
from time import sleep

led = LED(17)

# Code Morse
MORSE = {
    'A': '.-',    'B': '-...',  'C': '-.-.',  'D': '-..',
    'E': '.',     'F': '..-.',  'G': '--.',   'H': '....',
    'I': '..',    'J': '.---',  'K': '-.-',   'L': '.-..',
    'M': '--',    'N': '-.',    'O': '---',   'P': '.--.',
    'Q': '--.-',  'R': '.-.',   'S': '...',   'T': '-',
    'U': '..-',   'V': '...-',  'W': '.--',   'X': '-..-',
    'Y': '-.--',  'Z': '--..',
    '0': '-----', '1': '.----', '2': '..---', '3': '...--',
    '4': '....-', '5': '.....', '6': '-....', '7': '--...',
    '8': '---..', '9': '----.',
    ' ': ' '
}

# Durées en secondes
POINT = 0.2
TIRET = POINT * 3
PAUSE_SYMBOLE = POINT
PAUSE_LETTRE = POINT * 3
PAUSE_MOT = POINT * 7

def jouer_symbole(symbole):
    if symbole == '.':
        led.on()
        sleep(POINT)
        led.off()
    elif symbole == '-':
        led.on()
        sleep(TIRET)
        led.off()
    sleep(PAUSE_SYMBOLE)

def jouer_lettre(lettre):
    if lettre == ' ':
        sleep(PAUSE_MOT)
        return

    code = MORSE.get(lettre.upper(), '')
    print(f"{lettre.upper()}: {code}", end=' ', flush=True)

    for symbole in code:
        jouer_symbole(symbole)

    sleep(PAUSE_LETTRE)

def envoyer_message(message):
    print(f"\nEnvoi : {message}")
    print("Morse : ", end='')

    for lettre in message:
        jouer_lettre(lettre)

    print("\n")

# Exemple
envoyer_message("SOS")
envoyer_message("HELLO WORLD")
```

---

## 13. Exercices

### Exercice 1 : LED clignotante à fréquence variable

Créez un programme où la LED clignote plus vite quand vous maintenez le bouton appuyé.

<details>
<summary>Solution</summary>

```python
from gpiozero import LED, Button
from time import sleep

led = LED(17)
bouton = Button(18)

while True:
    if bouton.is_pressed:
        delai = 0.1  # Rapide
    else:
        delai = 0.5  # Lent

    led.on()
    sleep(delai)
    led.off()
    sleep(delai)
```
</details>

### Exercice 2 : Chenillard à 4 LEDs

Créez un chenillard qui fait défiler une LED allumée parmi 4.

<details>
<summary>Solution</summary>

```python
from gpiozero import LED
from time import sleep

leds = [LED(17), LED(27), LED(22), LED(23)]

while True:
    for led in leds:
        led.on()
        sleep(0.2)
        led.off()
```
</details>

### Exercice 3 : Boutons avec compteur

Utilisez deux boutons : un pour incrémenter un compteur, l'autre pour le réinitialiser. Affichez la valeur en binaire sur 4 LEDs.

<details>
<summary>Solution</summary>

```python
from gpiozero import LED, Button
from signal import pause

leds = [LED(17), LED(27), LED(22), LED(23)]
btn_inc = Button(18)
btn_reset = Button(24)

compteur = 0

def afficher():
    for i, led in enumerate(leds):
        if compteur & (1 << i):
            led.on()
        else:
            led.off()
    print(f"Compteur: {compteur}")

def incrementer():
    global compteur
    compteur = (compteur + 1) % 16
    afficher()

def reset():
    global compteur
    compteur = 0
    afficher()

btn_inc.when_pressed = incrementer
btn_reset.when_pressed = reset
afficher()

pause()
```
</details>

### Exercice 4 : Variation de luminosité automatique

Créez une LED qui fait un effet de "respiration" (augmente et diminue en luminosité progressivement).

<details>
<summary>Solution</summary>

```python
from gpiozero import PWMLED
from time import sleep

led = PWMLED(17)

while True:
    # Montée
    for i in range(101):
        led.value = i / 100
        sleep(0.02)
    # Descente
    for i in range(100, -1, -1):
        led.value = i / 100
        sleep(0.02)
```

Ou plus simplement :
```python
from gpiozero import PWMLED
from signal import pause

led = PWMLED(17)
led.pulse()
pause()
```
</details>

### Exercice 5 : Simon Says simplifié

Créez un jeu où une séquence d'allumage de LEDs est montrée, puis le joueur doit la reproduire avec des boutons. Commencez avec une séquence de 3.

<details>
<summary>Solution</summary>

```python
from gpiozero import LED, Button
from time import sleep
import random

# Configuration
leds = [LED(17), LED(27), LED(22)]
boutons = [Button(18), Button(23), Button(24)]

def afficher_sequence(sequence):
    """Affiche la séquence sur les LEDs"""
    for i in sequence:
        leds[i].on()
        sleep(0.5)
        leds[i].off()
        sleep(0.3)

def attendre_bouton():
    """Attend qu'un bouton soit pressé et retourne son index"""
    while True:
        for i, btn in enumerate(boutons):
            if btn.is_pressed:
                leds[i].on()
                sleep(0.2)
                leds[i].off()
                while btn.is_pressed:  # Attendre relâchement
                    sleep(0.01)
                return i
        sleep(0.01)

def jouer():
    niveau = 3
    sequence = [random.randint(0, 2) for _ in range(niveau)]

    print(f"\nNiveau {niveau} - Regardez la séquence...")
    sleep(1)
    afficher_sequence(sequence)

    print("À vous ! Reproduisez la séquence.")

    for i, attendu in enumerate(sequence):
        reponse = attendre_bouton()
        if reponse != attendu:
            print("❌ Mauvaise réponse !")
            for led in leds:
                led.blink(on_time=0.1, off_time=0.1, n=5)
            return False

    print("✅ Bravo !")
    return True

# Boucle de jeu
while True:
    input("Appuyez sur Entrée pour commencer...")
    jouer()
```
</details>

---

**Félicitations !** Vous maîtrisez maintenant les bases de l'électronique avec le Raspberry Pi et la programmation GPIO. Vous pouvez allumer des LEDs, lire des boutons, et créer des projets interactifs.

➡️ **Prochain module** : [Module 5 - Capteurs et Actionneurs](../05_Capteurs_et_Actionneurs/05_cours.md)
