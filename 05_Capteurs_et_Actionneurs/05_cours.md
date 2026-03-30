# Module 5 : Capteurs et Actionneurs

## Table des matières

1. [Introduction aux capteurs et actionneurs](#1-introduction-aux-capteurs-et-actionneurs)
2. [Capteur de température et humidité (DHT11/DHT22)](#2-capteur-de-température-et-humidité-dht11dht22)
3. [Capteur ultrason (HC-SR04)](#3-capteur-ultrason-hc-sr04)
4. [Capteur de mouvement (PIR)](#4-capteur-de-mouvement-pir)
5. [Capteur de lumière (photorésistance)](#5-capteur-de-lumière-photorésistance)
6. [Contrôle de LED RGB](#6-contrôle-de-led-rgb)
7. [PWM avancé](#7-pwm-avancé)
8. [Servomoteurs](#8-servomoteurs)
9. [Moteurs DC avec L298N](#9-moteurs-dc-avec-l298n)
10. [Module relais](#10-module-relais)
11. [Buzzer](#11-buzzer)
12. [Projets pratiques](#12-projets-pratiques)
13. [Exercices](#13-exercices)

---

## 1. Introduction aux capteurs et actionneurs

### Définitions

**Capteur (Sensor)** : Composant qui mesure une grandeur physique et la convertit en signal électrique.
- Entrée : phénomène physique (température, distance, lumière...)
- Sortie : signal électrique (tension, courant, impulsions)

**Actionneur (Actuator)** : Composant qui convertit un signal électrique en action physique.
- Entrée : signal électrique
- Sortie : mouvement, son, lumière, chaleur...

```
┌─────────────────────────────────────────────────────────────┐
│                    RASPBERRY PI                              │
│                                                              │
│  ┌─────────┐         ┌──────────┐         ┌─────────┐       │
│  │ Capteur │ ──────► │   GPIO   │ ──────► │Actionneur│      │
│  │         │  signal │          │ commande│          │      │
│  └─────────┘         └──────────┘         └─────────┘       │
│       ▲                   │                    │            │
│       │                   │                    ▼            │
│   température         Programme            mouvement        │
│   distance            Python               son              │
│   lumière                                  lumière          │
└─────────────────────────────────────────────────────────────┘
```

### Signaux analogiques vs numériques

| Type | Description | Exemples |
|------|-------------|----------|
| **Numérique** | États discrets (0 ou 1) | Bouton, PIR, capteur de fin de course |
| **Analogique** | Variation continue | Photorésistance, potentiomètre |
| **PWM** | Signal numérique simulant l'analogique | Intensité LED, vitesse moteur |
| **Protocole** | Communication structurée | DHT11, I2C, SPI |

### Le problème de l'analogique sur Raspberry Pi

Le Raspberry Pi n'a **pas de convertisseur analogique-numérique (ADC)** intégré. Pour lire des capteurs analogiques, il faut :

1. Utiliser un ADC externe (MCP3008, ADS1115)
2. Utiliser un circuit RC et mesurer le temps de charge
3. Choisir des capteurs avec sortie numérique

---

## 2. Capteur de température et humidité (DHT11/DHT22)

### Présentation

Les capteurs DHT sont très populaires pour mesurer température et humidité. Ils communiquent via un protocole numérique propriétaire.

| Caractéristique | DHT11 | DHT22 |
|-----------------|-------|-------|
| Température | 0-50°C (±2°C) | -40 à 80°C (±0.5°C) |
| Humidité | 20-80% (±5%) | 0-100% (±2%) |
| Fréquence lecture | Max 1/s | Max 0.5/s |
| Prix | ~2€ | ~5€ |

### Brochage DHT

```
     ┌───────────┐
     │  DHT11/22 │
     │           │
     │  ●  ●  ●  │
     └──┬──┬──┬──┘
        │  │  │
       VCC │ GND
       (+) │ (-)
          DATA

Vue de face :
Pin 1 (gauche) : VCC (3.3V ou 5V)
Pin 2 (centre) : DATA (vers GPIO)
Pin 3 (droite) : GND
```

### Schéma de connexion

```
    Raspberry Pi                DHT22
   ┌────────────┐            ┌───────┐
   │            │            │       │
   │  3.3V ─────┼────────────┤ VCC   │
   │            │    ┌───────┤ DATA  │
   │  GPIO 4 ───┼────┘       │       │
   │            │            │ GND   │
   │   GND ─────┼────────────┤       │
   │            │            └───────┘
   └────────────┘

Note : Une résistance pull-up de 10kΩ entre VCC et DATA
       est souvent nécessaire (parfois intégrée au module)
```

### Installation de la bibliothèque

```bash
sudo apt update
sudo apt install python3-pip
pip3 install adafruit-circuitpython-dht
sudo apt install libgpiod2
```

### Lecture du capteur

```python
#!/usr/bin/env python3
"""
dht_lecture.py - Lecture du capteur DHT22
"""

import adafruit_dht
import board
import time

# Initialiser le capteur sur GPIO4 (D4)
# Pour DHT11, utiliser : adafruit_dht.DHT11(board.D4)
capteur = adafruit_dht.DHT22(board.D4)

while True:
    try:
        temperature = capteur.temperature
        humidite = capteur.humidity

        print(f"Température: {temperature:.1f}°C")
        print(f"Humidité: {humidite:.1f}%")
        print("-" * 30)

    except RuntimeError as e:
        # Les erreurs de lecture sont fréquentes
        print(f"Erreur de lecture: {e}")

    time.sleep(2)  # DHT22 : min 2s entre lectures
```

### Gestion robuste des erreurs

```python
#!/usr/bin/env python3
"""
dht_robuste.py - Lecture robuste du DHT22 avec moyennes
"""

import adafruit_dht
import board
import time
from collections import deque

capteur = adafruit_dht.DHT22(board.D4)

# Historique pour calcul de moyenne
historique_temp = deque(maxlen=10)
historique_hum = deque(maxlen=10)

def lire_avec_retry(max_essais=5):
    """Tente plusieurs lectures pour obtenir une valeur valide"""
    for essai in range(max_essais):
        try:
            temp = capteur.temperature
            hum = capteur.humidity

            if temp is not None and hum is not None:
                return temp, hum

        except RuntimeError:
            pass

        time.sleep(0.5)

    return None, None

def moyenne(historique):
    if not historique:
        return None
    return sum(historique) / len(historique)

while True:
    temp, hum = lire_avec_retry()

    if temp is not None:
        historique_temp.append(temp)
        historique_hum.append(hum)

        print(f"Instantané  - Temp: {temp:.1f}°C | Hum: {hum:.1f}%")
        print(f"Moyenne     - Temp: {moyenne(historique_temp):.1f}°C | "
              f"Hum: {moyenne(historique_hum):.1f}%")
        print("-" * 50)
    else:
        print("Échec de lecture après plusieurs tentatives")

    time.sleep(3)
```

---

## 3. Capteur ultrason (HC-SR04)

### Principe de fonctionnement

Le HC-SR04 mesure la distance en envoyant une impulsion ultrasonique et en mesurant le temps de retour de l'écho.

```
         ┌──────────────────────────────────────────┐
         │                                          │
         │     )))))))))) ───────────►              │  Émission
         │         ultrason (40kHz)                 │
         │                                          │
         │              ●                           │  Objet
         │                                          │
         │     ◄─────────── ((((((((((              │  Écho
         │                                          │
         └──────────────────────────────────────────┘

         Distance = (Temps × Vitesse du son) / 2
                  = (Temps × 343 m/s) / 2
                  = Temps × 17150 cm/s
```

### Spécifications

| Caractéristique | Valeur |
|-----------------|--------|
| Tension | 5V |
| Portée | 2 cm - 400 cm |
| Précision | ±3 mm |
| Angle de mesure | 15° |

### Brochage

```
      ┌─────────────────────┐
      │      HC-SR04        │
      │  ┌───┐      ┌───┐   │
      │  │ ◯ │      │ ◯ │   │
      │  │TX │      │RX │   │
      │  └───┘      └───┘   │
      │  ●    ●    ●    ●   │
      └──┬────┬────┬────┬───┘
         │    │    │    │
        VCC TRIG ECHO GND
        (5V)

TRIG : Déclenchement (envoyer impulsion)
ECHO : Signal de retour (mesurer durée)
```

### Schéma de connexion

**ATTENTION** : Le signal ECHO est en 5V, il faut le réduire à 3.3V !

```
    Raspberry Pi                HC-SR04
   ┌────────────┐            ┌──────────┐
   │            │            │          │
   │    5V ─────┼────────────┤ VCC      │
   │            │            │          │
   │ GPIO 23 ───┼────────────┤ TRIG     │
   │            │            │          │
   │            │    ┌───────┤ ECHO     │
   │ GPIO 24 ───┼────┴──┐    │          │
   │            │    R1 │    │          │
   │            │  (1kΩ)│    │          │
   │            │       │    │          │
   │   GND ─────┼───┬───┴────┤ GND      │
   │            │   │   R2   │          │
   │            │   │ (2kΩ)  │          │
   └────────────┘   └────────┴──────────┘

Diviseur de tension pour ECHO :
3.3V = 5V × (R2 / (R1 + R2))
     = 5V × (2kΩ / 3kΩ) = 3.33V ✓
```

### Mesure de distance avec gpiozero

```python
#!/usr/bin/env python3
"""
ultrason_distance.py - Mesure de distance avec HC-SR04
"""

from gpiozero import DistanceSensor
from time import sleep

# Capteur sur TRIG=GPIO23, ECHO=GPIO24
capteur = DistanceSensor(echo=24, trigger=23)

while True:
    distance = capteur.distance * 100  # Convertir en cm

    print(f"Distance : {distance:.1f} cm")

    if distance < 10:
        print("⚠️  Très proche !")
    elif distance < 30:
        print("Proche")

    sleep(0.5)
```

### Implémentation manuelle avec RPi.GPIO

```python
#!/usr/bin/env python3
"""
ultrason_manuel.py - Mesure manuelle avec HC-SR04
"""

import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)

TRIG = 23
ECHO = 24

GPIO.setup(TRIG, GPIO.OUT)
GPIO.setup(ECHO, GPIO.IN)

def mesurer_distance():
    # S'assurer que TRIG est LOW
    GPIO.output(TRIG, False)
    time.sleep(0.05)

    # Envoyer impulsion de 10µs
    GPIO.output(TRIG, True)
    time.sleep(0.00001)
    GPIO.output(TRIG, False)

    # Attendre le début de l'écho (ECHO passe à HIGH)
    debut_attente = time.time()
    while GPIO.input(ECHO) == 0:
        debut = time.time()
        if debut - debut_attente > 0.1:  # Timeout 100ms
            return None

    # Mesurer la durée de l'écho (ECHO à HIGH)
    while GPIO.input(ECHO) == 1:
        fin = time.time()
        if fin - debut > 0.1:  # Timeout
            return None

    # Calculer la distance
    duree = fin - debut
    distance = (duree * 34300) / 2  # Vitesse son = 343 m/s

    return distance

try:
    while True:
        distance = mesurer_distance()

        if distance is not None:
            print(f"Distance : {distance:.1f} cm")
        else:
            print("Erreur de mesure")

        time.sleep(0.5)

except KeyboardInterrupt:
    GPIO.cleanup()
```

### Filtrage des mesures

```python
from collections import deque

def mesure_filtree(nb_mesures=5):
    """Effectue plusieurs mesures et retourne la médiane"""
    mesures = []

    for _ in range(nb_mesures):
        d = mesurer_distance()
        if d is not None and 2 < d < 400:  # Dans la plage valide
            mesures.append(d)
        time.sleep(0.05)

    if not mesures:
        return None

    # Retourner la médiane
    mesures.sort()
    return mesures[len(mesures) // 2]
```

---

## 4. Capteur de mouvement (PIR)

### Principe de fonctionnement

Le capteur PIR (Passive Infrared) détecte les variations de rayonnement infrarouge, notamment celles causées par le mouvement des corps chauds (humains, animaux).

```
                    ┌─────────────────┐
                    │   Lentille de   │
                    │    Fresnel      │
                    │  ┌───────────┐  │
                    │ /│  Zones de │\ │
                    │/ │ détection │ \│
                    │  └───────────┘  │
                    │       PIR       │
                    └─────────────────┘
                           │
                           ▼
              Mouvement → Variation IR → Signal
```

### Spécifications HC-SR501

| Caractéristique | Valeur |
|-----------------|--------|
| Tension | 5V - 20V |
| Sortie | 3.3V (compatible GPIO) |
| Angle | ~120° |
| Portée | 3-7 m (réglable) |
| Délai | 5s - 300s (réglable) |

### Brochage et réglages

```
        ┌─────────────────────┐
        │      HC-SR501       │
        │   ┌─────────────┐   │
        │   │ ◎ Lentille  │   │
        │   └─────────────┘   │
        │                     │
        │  [Sens] [Temps]     │  ← Potentiomètres
        │    ●       ●        │
        │                     │
        │  ●    ●    ●        │  ← Broches
        └──┬────┬────┬────────┘
           │    │    │
          VCC  OUT  GND
          (5V)

Jumper (mode) :
- H : Répétition (reste HIGH tant qu'il y a mouvement)
- L : Non-répétition (une seule impulsion)
```

### Schéma de connexion

```
    Raspberry Pi               HC-SR501
   ┌────────────┐            ┌──────────┐
   │            │            │          │
   │    5V ─────┼────────────┤ VCC      │
   │            │            │          │
   │ GPIO 17 ───┼────────────┤ OUT      │
   │            │            │          │
   │   GND ─────┼────────────┤ GND      │
   │            │            │          │
   └────────────┘            └──────────┘
```

### Détection de mouvement

```python
#!/usr/bin/env python3
"""
pir_detection.py - Détection de mouvement avec PIR
"""

from gpiozero import MotionSensor
from signal import pause

pir = MotionSensor(17)

def mouvement_detecte():
    print("🚶 Mouvement détecté !")

def plus_de_mouvement():
    print("😴 Plus de mouvement")

pir.when_motion = mouvement_detecte
pir.when_no_motion = plus_de_mouvement

print("Capteur PIR initialisé. Attendez 60s pour la calibration...")
print("En attente de mouvement...")

pause()
```

### Système d'alarme simple

```python
#!/usr/bin/env python3
"""
alarme_pir.py - Système d'alarme avec PIR et LED
"""

from gpiozero import MotionSensor, LED, Buzzer
from time import sleep
from datetime import datetime

pir = MotionSensor(17)
led = LED(27)
buzzer = Buzzer(22)

def alarme():
    timestamp = datetime.now().strftime("%H:%M:%S")
    print(f"[{timestamp}] 🚨 ALARME ! Mouvement détecté !")

    # Activer alarme pendant 5 secondes
    for _ in range(5):
        led.on()
        buzzer.on()
        sleep(0.2)
        led.off()
        buzzer.off()
        sleep(0.2)

def fin_alarme():
    led.off()
    buzzer.off()
    print("Surveillance reprise...")

pir.when_motion = alarme
pir.when_no_motion = fin_alarme

print("Système d'alarme activé")
print("Calibration en cours (60s)...")
sleep(60)
print("✓ Système opérationnel !")

from signal import pause
pause()
```

---

## 5. Capteur de lumière (photorésistance)

### Principe

Une photorésistance (LDR - Light Dependent Resistor) change de résistance selon la lumière :
- Lumière forte → Résistance faible (~1kΩ)
- Obscurité → Résistance élevée (~10MΩ)

### Le problème : signal analogique

Le Raspberry Pi ne peut pas lire directement une valeur analogique. Solutions :

1. **Circuit RC** : Mesurer le temps de charge d'un condensateur
2. **ADC externe** : MCP3008, ADS1115
3. **Module numérique** : Capteur avec comparateur intégré

### Méthode 1 : Circuit RC

```
    Raspberry Pi
   ┌────────────┐
   │            │        LDR
   │ GPIO 17 ───┼────────[  ]────┐
   │            │                │
   │            │                │
   │            │    ┌───────────┤
   │            │    │     1µF   │
   │            │    │    ===    │
   │            │    │     │     │
   │   GND ─────┼────┴─────┴─────┘
   │            │
   └────────────┘

Principe : On décharge le condensateur, puis on mesure
le temps qu'il met à se charger via la LDR.
Plus il y a de lumière → LDR faible → charge rapide.
```

```python
#!/usr/bin/env python3
"""
ldr_rc.py - Lecture LDR par méthode RC
"""

import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
LDR_PIN = 17

def lire_ldr():
    # Décharger le condensateur
    GPIO.setup(LDR_PIN, GPIO.OUT)
    GPIO.output(LDR_PIN, GPIO.LOW)
    time.sleep(0.1)

    # Mesurer le temps de charge
    GPIO.setup(LDR_PIN, GPIO.IN)

    compteur = 0
    while GPIO.input(LDR_PIN) == GPIO.LOW:
        compteur += 1
        if compteur > 1000000:  # Timeout
            break

    return compteur

try:
    while True:
        valeur = lire_ldr()
        # Valeur basse = lumière forte
        # Valeur haute = obscurité

        if valeur < 10000:
            print(f"☀️  Lumière forte ({valeur})")
        elif valeur < 100000:
            print(f"🌤️  Lumière moyenne ({valeur})")
        else:
            print(f"🌙 Obscurité ({valeur})")

        time.sleep(0.5)

except KeyboardInterrupt:
    GPIO.cleanup()
```

### Méthode 2 : Module LDR numérique

Certains modules LDR ont un comparateur intégré qui donne une sortie HIGH/LOW selon un seuil réglable.

```python
from gpiozero import LightSensor
from signal import pause

# Module LDR numérique
capteur = LightSensor(17)

def lumiere():
    print("☀️  Lumière détectée")

def obscurite():
    print("🌙 Obscurité détectée")

capteur.when_light = lumiere
capteur.when_dark = obscurite

pause()
```

### Méthode 3 : ADC MCP3008

```
MCP3008 (ADC 10 bits, 8 canaux, SPI)

    Raspberry Pi                MCP3008
   ┌────────────┐            ┌──────────┐
   │            │            │          │
   │   3.3V ────┼────────────┤ VDD, VREF│
   │            │            │          │
   │    GND ────┼────────────┤ AGND,DGND│
   │            │            │          │
   │GPIO10(MOSI)┼────────────┤ DIN      │
   │GPIO9 (MISO)┼────────────┤ DOUT     │
   │GPIO11(SCLK)┼────────────┤ CLK      │
   │GPIO8 (CE0) ┼────────────┤ CS       │
   │            │            │          │
   │            │     ┌──────┤ CH0      │
   │            │     │      │          │
   └────────────┘    LDR     └──────────┘
                      │
                     GND
```

```python
#!/usr/bin/env python3
"""
ldr_mcp3008.py - Lecture LDR via MCP3008
"""

import spidev
import time

# Initialiser SPI
spi = spidev.SpiDev()
spi.open(0, 0)  # Bus 0, Device 0 (CE0)
spi.max_speed_hz = 1000000

def lire_adc(canal):
    """Lit une valeur sur le canal spécifié (0-7)"""
    if canal < 0 or canal > 7:
        return -1

    # Commande MCP3008
    cmd = [1, (8 + canal) << 4, 0]
    reponse = spi.xfer2(cmd)

    # Extraire la valeur 10 bits
    valeur = ((reponse[1] & 3) << 8) + reponse[2]
    return valeur

try:
    while True:
        valeur = lire_adc(0)  # Canal 0
        pourcentage = (valeur / 1023) * 100

        print(f"Lumière : {valeur}/1023 ({pourcentage:.1f}%)")
        time.sleep(0.5)

except KeyboardInterrupt:
    spi.close()
```

---

## 6. Contrôle de LED RGB

### LED RGB : Principe

Une LED RGB contient 3 LEDs (Rouge, Vert, Bleu) dans un seul boîtier. En mélangeant les intensités, on obtient toutes les couleurs.

```
         LED RGB Cathode Commune

              R    G    B
              │    │    │
            ┌─┴──┬─┴──┬─┴─┐
            │    │    │   │
            │  LED RGB    │
            │    │        │
            └────┴────────┘
                 │
                 │ Cathode (la plus longue)
                 ▼
                GND

Types :
- Cathode commune : GND partagé, anodes séparées (GPIO → +)
- Anode commune : VCC partagé, cathodes séparées (GPIO → -)
```

### Schéma de connexion (cathode commune)

```
    Raspberry Pi                LED RGB
   ┌────────────┐
   │            │            ┌──┬──┬──┐
   │ GPIO 17 ───┼──[220Ω]────┤R │G │B │
   │ GPIO 27 ───┼──[220Ω]────┤  │  │  │
   │ GPIO 22 ───┼──[220Ω]────┤  │  │  │
   │            │            └──┴┬─┴──┘
   │            │                │
   │   GND ─────┼────────────────┘ Cathode
   │            │
   └────────────┘
```

### Contrôle avec gpiozero

```python
#!/usr/bin/env python3
"""
led_rgb.py - Contrôle LED RGB avec gpiozero
"""

from gpiozero import RGBLED
from time import sleep

# LED RGB sur GPIO 17(R), 27(G), 22(B)
led = RGBLED(red=17, green=27, blue=22)

# Couleurs de base
print("Rouge")
led.color = (1, 0, 0)
sleep(1)

print("Vert")
led.color = (0, 1, 0)
sleep(1)

print("Bleu")
led.color = (0, 0, 1)
sleep(1)

# Mélanges
print("Jaune (R+G)")
led.color = (1, 1, 0)
sleep(1)

print("Cyan (G+B)")
led.color = (0, 1, 1)
sleep(1)

print("Magenta (R+B)")
led.color = (1, 0, 1)
sleep(1)

print("Blanc (R+G+B)")
led.color = (1, 1, 1)
sleep(1)

print("Orange")
led.color = (1, 0.5, 0)
sleep(1)

# Éteindre
led.off()
```

### Cycle de couleurs arc-en-ciel

```python
#!/usr/bin/env python3
"""
rgb_arc_en_ciel.py - Effet arc-en-ciel
"""

from gpiozero import RGBLED
from colorzero import Color
from time import sleep

led = RGBLED(red=17, green=27, blue=22)

print("Arc-en-ciel ! Ctrl+C pour arrêter")

try:
    while True:
        # Parcourir les teintes (0 à 360 degrés)
        for hue in range(360):
            # Créer couleur avec saturation et luminosité max
            couleur = Color(h=hue/360, s=1, l=0.5)
            led.color = couleur
            sleep(0.02)

except KeyboardInterrupt:
    led.off()
    print("\nTerminé")
```

### Couleur selon température (exemple pratique)

```python
#!/usr/bin/env python3
"""
temperature_couleur.py - LED RGB indiquant la température
"""

from gpiozero import RGBLED
import adafruit_dht
import board
import time

led = RGBLED(red=17, green=27, blue=22)
dht = adafruit_dht.DHT22(board.D4)

def temperature_vers_couleur(temp):
    """Convertit température en couleur (bleu froid → rouge chaud)"""
    # Normaliser entre 15°C (froid) et 30°C (chaud)
    temp_norm = (temp - 15) / 15
    temp_norm = max(0, min(1, temp_norm))

    if temp_norm < 0.5:
        # Bleu → Vert
        r = 0
        g = temp_norm * 2
        b = 1 - (temp_norm * 2)
    else:
        # Vert → Rouge
        r = (temp_norm - 0.5) * 2
        g = 1 - ((temp_norm - 0.5) * 2)
        b = 0

    return (r, g, b)

while True:
    try:
        temp = dht.temperature

        if temp is not None:
            couleur = temperature_vers_couleur(temp)
            led.color = couleur
            print(f"Température: {temp:.1f}°C → Couleur: {couleur}")

    except RuntimeError:
        pass

    time.sleep(2)
```

---

## 7. PWM avancé

### Rappel : Principe du PWM

```
Fréquence = 1000 Hz (1ms par cycle)

Duty Cycle 25% :
├─────┤─────────────────┤
│ ON  │       OFF       │
│0.25ms│    0.75ms      │

Duty Cycle 75% :
├─────────────────┤─────┤
│       ON        │ OFF │
│    0.75ms       │0.25ms│
```

### PWM matériel vs logiciel

| Aspect | PWM Logiciel | PWM Matériel |
|--------|--------------|--------------|
| GPIO | Tous | GPIO 12, 13, 18, 19 |
| Précision | Variable | Très précise |
| CPU | Charge le CPU | Autonome |
| Fréquence | Limitée | Jusqu'à MHz |
| Jitter | Possible | Inexistant |
| Utilisation | LEDs | Servos, audio |

### Contrôle de luminosité multiple

```python
#!/usr/bin/env python3
"""
pwm_multi_led.py - Contrôle PWM de plusieurs LEDs
"""

from gpiozero import PWMLED
from time import sleep
import math

# 3 LEDs avec PWM
leds = [PWMLED(17), PWMLED(27), PWMLED(22)]

print("Effet de vague lumineuse")

try:
    t = 0
    while True:
        for i, led in enumerate(leds):
            # Décalage de phase pour chaque LED
            phase = i * (2 * math.pi / len(leds))
            # Fonction sinusoïdale pour variation douce
            led.value = (math.sin(t + phase) + 1) / 2

        t += 0.1
        sleep(0.05)

except KeyboardInterrupt:
    for led in leds:
        led.off()
```

### PWM haute fréquence avec pigpio

Pour un PWM très précis, utilisez la bibliothèque `pigpio` :

```bash
sudo apt install pigpio python3-pigpio
sudo systemctl enable pigpiod
sudo systemctl start pigpiod
```

```python
#!/usr/bin/env python3
"""
pwm_pigpio.py - PWM précis avec pigpio
"""

import pigpio
import time

pi = pigpio.pi()

if not pi.connected:
    print("Erreur : pigpiod n'est pas lancé")
    exit()

LED = 17

# Configuration PWM
# Fréquence en Hz, duty cycle en 0-255
pi.set_PWM_frequency(LED, 1000)  # 1kHz
pi.set_PWM_range(LED, 255)       # Résolution 8 bits

try:
    while True:
        # Variation de luminosité
        for dc in range(256):
            pi.set_PWM_dutycycle(LED, dc)
            time.sleep(0.005)
        for dc in range(255, -1, -1):
            pi.set_PWM_dutycycle(LED, dc)
            time.sleep(0.005)

except KeyboardInterrupt:
    pi.set_PWM_dutycycle(LED, 0)
    pi.stop()
```

---

## 8. Servomoteurs

### Principe de fonctionnement

Un servomoteur se positionne à un angle précis selon la largeur d'impulsion PWM reçue.

```
Signal PWM (période ~20ms = 50Hz)

Position 0° :
├─┤───────────────────┤
│1ms│      19ms       │

Position 90° :
├───┤─────────────────┤
│1.5ms│    18.5ms     │

Position 180° :
├─────┤───────────────┤
│ 2ms │    18ms       │
```

### Types de servomoteurs

| Type | Rotation | Utilisation |
|------|----------|-------------|
| Standard | 0-180° | Bras robotiques, orientation |
| Rotation continue | 360° continu | Roues, rotation |

### Connexion

```
    Raspberry Pi               Servo SG90
   ┌────────────┐            ┌──────────┐
   │            │            │   ┌──┐   │
   │    5V ─────┼────────────┤ Rouge    │ (Alimentation)
   │            │            │          │
   │ GPIO 18 ───┼────────────┤ Orange   │ (Signal PWM)
   │            │            │          │
   │   GND ─────┼────────────┤ Marron   │ (Masse)
   │            │            │          │
   └────────────┘            └──────────┘

⚠️ Pour plusieurs servos, utilisez une alimentation externe !
```

### Contrôle avec gpiozero

```python
#!/usr/bin/env python3
"""
servo_basique.py - Contrôle d'un servomoteur
"""

from gpiozero import Servo
from time import sleep

# Servo sur GPIO 18
servo = Servo(18)

# Position minimum (-1 = 0°)
print("Position minimum (0°)")
servo.min()
sleep(1)

# Position milieu (0 = 90°)
print("Position milieu (90°)")
servo.mid()
sleep(1)

# Position maximum (1 = 180°)
print("Position maximum (180°)")
servo.max()
sleep(1)

# Positions intermédiaires
print("Positions intermédiaires")
for val in [-1, -0.5, 0, 0.5, 1, 0.5, 0, -0.5, -1]:
    servo.value = val
    sleep(0.5)

# Libérer le servo (arrête le signal PWM)
servo.detach()
```

### Calibration du servo

Les servos ne sont pas tous identiques. Ajustez les largeurs d'impulsion :

```python
from gpiozero import Servo
from gpiozero.pins.pigpio import PiGPIOFactory

# Utiliser pigpio pour plus de précision
factory = PiGPIOFactory()

# Calibration personnalisée
# min_pulse_width : durée pour position min (défaut 1ms)
# max_pulse_width : durée pour position max (défaut 2ms)
servo = Servo(18,
              min_pulse_width=0.5/1000,   # 0.5ms
              max_pulse_width=2.5/1000,   # 2.5ms
              pin_factory=factory)
```

### Servo avec angle en degrés

```python
#!/usr/bin/env python3
"""
servo_angle.py - Contrôle en degrés
"""

from gpiozero import AngularServo
from gpiozero.pins.pigpio import PiGPIOFactory
from time import sleep

factory = PiGPIOFactory()

# Servo avec plage d'angles
servo = AngularServo(18,
                     min_angle=0,
                     max_angle=180,
                     min_pulse_width=0.5/1000,
                     max_pulse_width=2.5/1000,
                     pin_factory=factory)

# Positionner à un angle précis
servo.angle = 0
sleep(1)

servo.angle = 45
sleep(1)

servo.angle = 90
sleep(1)

servo.angle = 135
sleep(1)

servo.angle = 180
sleep(1)

# Balayage lent
for angle in range(0, 181, 5):
    servo.angle = angle
    print(f"Angle: {angle}°")
    sleep(0.1)
```

### Servo contrôlé par distance

```python
#!/usr/bin/env python3
"""
servo_ultrason.py - Servo orienté par capteur distance
"""

from gpiozero import AngularServo, DistanceSensor
from gpiozero.pins.pigpio import PiGPIOFactory
from time import sleep

factory = PiGPIOFactory()

servo = AngularServo(18, min_angle=0, max_angle=180,
                     pin_factory=factory)
capteur = DistanceSensor(echo=24, trigger=23)

print("Le servo pointe vers les objets proches !")

while True:
    distance = capteur.distance * 100  # cm

    # Mapper distance (5-50cm) vers angle (0-180°)
    if distance < 5:
        angle = 0
    elif distance > 50:
        angle = 180
    else:
        angle = ((distance - 5) / 45) * 180

    servo.angle = angle
    print(f"Distance: {distance:.1f}cm → Angle: {angle:.0f}°")

    sleep(0.1)
```

---

## 9. Moteurs DC avec L298N

### Module L298N

Le L298N est un driver de moteur permettant de contrôler 2 moteurs DC bidirectionnels avec contrôle de vitesse.

```
                    ┌─────────────────────┐
                    │       L298N         │
                    │                     │
     +12V ──────────┤ +12V          OUT1 ├───── Moteur A (+)
                    │                     │
      +5V ──────────┤ +5V           OUT2 ├───── Moteur A (-)
                    │                     │
       GND ─────────┤ GND           OUT3 ├───── Moteur B (+)
                    │                     │
    GPIO ──────────┤ ENA           OUT4 ├───── Moteur B (-)
    GPIO ──────────┤ IN1                 │
    GPIO ──────────┤ IN2                 │
    GPIO ──────────┤ IN3                 │
    GPIO ──────────┤ IN4                 │
    GPIO ──────────┤ ENB                 │
                    └─────────────────────┘

ENA/ENB : Enable (PWM pour vitesse)
IN1-IN4 : Direction

Sens moteur A :
IN1=HIGH, IN2=LOW  → Avant
IN1=LOW, IN2=HIGH  → Arrière
IN1=IN2 (same)     → Stop

Jumper 5V : Si présent, régulateur 5V actif
            (utilisable pour alimenter le Pi)
```

### Connexion

```
    Raspberry Pi                L298N
   ┌────────────┐            ┌──────────┐
   │            │            │          │
   │    5V ◄────┼────────────┤ +5V      │  (si jumper)
   │            │            │          │
   │   GND ─────┼────────────┤ GND      │
   │            │            │          │
   │ GPIO 17 ───┼────────────┤ IN1      │  Moteur A
   │ GPIO 27 ───┼────────────┤ IN2      │
   │ GPIO 22 ───┼────────────┤ ENA (PWM)│
   │            │            │          │
   │ GPIO 23 ───┼────────────┤ IN3      │  Moteur B
   │ GPIO 24 ───┼────────────┤ IN4      │
   │ GPIO 25 ───┼────────────┤ ENB (PWM)│
   │            │            │          │
   └────────────┘            └──────────┘
                                  │
                        Alimentation externe
                            (6-12V)
```

### Contrôle d'un moteur

```python
#!/usr/bin/env python3
"""
moteur_dc.py - Contrôle moteur DC avec L298N
"""

from gpiozero import Motor, PWMOutputDevice
from time import sleep

# Moteur A sur IN1=GPIO17, IN2=GPIO27, ENA=GPIO22
moteur = Motor(forward=17, backward=27, enable=22, pwm=True)

# Avancer à pleine vitesse
print("Avancer (100%)")
moteur.forward(speed=1)
sleep(2)

# Avancer à mi-vitesse
print("Avancer (50%)")
moteur.forward(speed=0.5)
sleep(2)

# Stop
print("Stop")
moteur.stop()
sleep(1)

# Reculer
print("Reculer (75%)")
moteur.backward(speed=0.75)
sleep(2)

# Stop
moteur.stop()
```

### Robot à deux roues

```python
#!/usr/bin/env python3
"""
robot_deux_roues.py - Robot mobile basique
"""

from gpiozero import Robot
from time import sleep

# Robot avec moteur gauche (IN1, IN2) et droit (IN3, IN4)
robot = Robot(left=(17, 27), right=(23, 24))

# Avancer
print("Avancer")
robot.forward()
sleep(2)

# Reculer
print("Reculer")
robot.backward()
sleep(2)

# Tourner à gauche
print("Gauche")
robot.left()
sleep(1)

# Tourner à droite
print("Droite")
robot.right()
sleep(1)

# Arc vers la gauche (roue droite plus rapide)
print("Arc gauche")
robot.forward(speed=0.5, curve_left=0.3)
sleep(2)

# Stop
robot.stop()
```

### Rampe d'accélération

```python
#!/usr/bin/env python3
"""
moteur_rampe.py - Accélération et décélération progressives
"""

from gpiozero import Motor
from time import sleep

moteur = Motor(forward=17, backward=27, enable=22, pwm=True)

def accelerer(vitesse_cible, duree=2):
    """Accélère progressivement jusqu'à la vitesse cible"""
    steps = 50
    for i in range(steps + 1):
        vitesse = (i / steps) * vitesse_cible
        moteur.forward(speed=vitesse)
        sleep(duree / steps)

def decelerer(duree=2):
    """Décélère progressivement jusqu'à l'arrêt"""
    vitesse_actuelle = moteur.value
    steps = 50
    for i in range(steps, -1, -1):
        vitesse = (i / steps) * vitesse_actuelle
        moteur.forward(speed=vitesse)
        sleep(duree / steps)
    moteur.stop()

# Démarrage en douceur
print("Accélération...")
accelerer(1.0, duree=3)
print("Pleine vitesse")
sleep(2)

# Arrêt en douceur
print("Décélération...")
decelerer(duree=3)
print("Arrêté")
```

---

## 10. Module relais

### Principe

Un relais est un interrupteur électromécanique commandé par un signal basse tension. Il permet de contrôler des appareils haute tension (230V) en toute sécurité.

```
              ┌─────────────────────────┐
              │     Module Relais       │
              │                         │
    ┌─────────┤ VCC    ┌──────┐   COM ├─────────┐
    │         │        │Relais│        │         │
    │ ┌───────┤ IN     │ ┌──┐ │   NO  ├───────┐ │
    │ │       │        │ ├──┤ │        │       │ │
    │ │   ┌───┤ GND    │ └──┘ │   NC  ├───┐   │ │
    │ │   │   │        └──────┘        │   │   │ │
    │ │   │   └─────────────────────────┘   │   │
    │ │   │                                  │   │
    │ │   │     Commande                     │   │
    │ │   │     3.3V / 5V              Charge (230V)
    │ │   │                                  │
    │ │   │   NO = Normally Open (ouvert au repos)
    │ │   │   NC = Normally Closed (fermé au repos)
    │ │   │   COM = Common (commun)
    └─┴───┴──────────────────────────────────┴───┘
```

### Schéma de connexion

```
    Raspberry Pi               Module Relais 1 canal
   ┌────────────┐            ┌───────────────────┐
   │            │            │                   │
   │    5V ─────┼────────────┤ VCC               │
   │            │            │                   │
   │ GPIO 17 ───┼────────────┤ IN                │
   │            │            │                   │
   │   GND ─────┼────────────┤ GND               │
   │            │            │                   │
   └────────────┘            │       COM ────────┼──┐
                             │                   │  │
                             │       NO  ────────┼──┼──► Appareil
                             │                   │  │    (lampe, etc.)
                             │       NC          │  │
                             │                   │  │
                             └───────────────────┘  │
                                                    │
                                              Secteur 230V
                                              (ATTENTION !)
```

### **SÉCURITÉ - HAUTE TENSION**

**⚠️ DANGER DE MORT ⚠️**

Travailler avec du 230V est **extrêmement dangereux** !

- Ne JAMAIS toucher les connexions haute tension pendant les tests
- Toujours débrancher l'alimentation secteur avant de modifier le câblage
- Utiliser des boîtiers isolants
- Si vous n'êtes pas sûr, faites appel à un électricien
- Les enfants ne doivent JAMAIS manipuler ces circuits

### Contrôle d'un relais

```python
#!/usr/bin/env python3
"""
relais.py - Contrôle d'un module relais
"""

from gpiozero import OutputDevice
from time import sleep

# Relais sur GPIO 17 (active_high=False si module actif LOW)
relais = OutputDevice(17, active_high=False)

print("Test du relais")

# Activer le relais
print("Relais ON (clic)")
relais.on()
sleep(2)

# Désactiver
print("Relais OFF (clic)")
relais.off()
sleep(2)

# Toggle rapide
print("Basculements rapides")
for _ in range(5):
    relais.toggle()
    sleep(0.5)

relais.off()
print("Terminé")
```

### Relais multiple

```python
#!/usr/bin/env python3
"""
relais_multi.py - Contrôle de plusieurs relais
"""

from gpiozero import OutputDevice
from time import sleep

# Module 4 relais
relais = [
    OutputDevice(17, active_high=False),
    OutputDevice(27, active_high=False),
    OutputDevice(22, active_high=False),
    OutputDevice(23, active_high=False),
]

print("Activation séquentielle des relais")

for i, r in enumerate(relais):
    print(f"Relais {i+1} ON")
    r.on()
    sleep(1)

print("\nTous éteints")
for r in relais:
    r.off()
```

### Minuterie avec relais

```python
#!/usr/bin/env python3
"""
minuterie.py - Allumer un appareil pendant une durée définie
"""

from gpiozero import OutputDevice, Button
from time import sleep
import threading

relais = OutputDevice(17, active_high=False)
bouton = Button(18)

temps_restant = 0
lock = threading.Lock()

def minuterie(duree):
    global temps_restant

    with lock:
        temps_restant = duree

    relais.on()
    print(f"Minuterie démarrée: {duree} secondes")

    while temps_restant > 0:
        print(f"Temps restant: {temps_restant}s")
        sleep(1)
        with lock:
            temps_restant -= 1

    relais.off()
    print("Minuterie terminée - Relais OFF")

def ajouter_temps():
    global temps_restant
    with lock:
        if temps_restant <= 0:
            # Démarrer une nouvelle minuterie
            threading.Thread(target=minuterie, args=(30,)).start()
        else:
            # Ajouter 30 secondes
            temps_restant += 30
            print(f"+30s → Total: {temps_restant}s")

bouton.when_pressed = ajouter_temps

print("Appuyez sur le bouton pour démarrer/ajouter du temps")

from signal import pause
pause()
```

---

## 11. Buzzer

### Types de buzzers

| Type | Fonctionnement | Contrôle |
|------|----------------|----------|
| **Actif** | Oscillateur interne | ON/OFF simple |
| **Passif** | Nécessite signal PWM | Fréquence = note |

### Buzzer actif

```python
#!/usr/bin/env python3
"""
buzzer_actif.py - Buzzer actif simple
"""

from gpiozero import Buzzer
from time import sleep

buzzer = Buzzer(17)

# Bip simple
buzzer.on()
sleep(0.5)
buzzer.off()

# Bips multiples
for _ in range(3):
    buzzer.beep(on_time=0.1, off_time=0.1, n=1)
    sleep(0.3)
```

### Buzzer passif - Notes musicales

```python
#!/usr/bin/env python3
"""
buzzer_notes.py - Jouer des notes avec buzzer passif
"""

from gpiozero import TonalBuzzer
from gpiozero.tones import Tone
from time import sleep

buzzer = TonalBuzzer(17)

# Fréquences des notes (Hz)
NOTES = {
    'C4': 262,  # Do
    'D4': 294,  # Ré
    'E4': 330,  # Mi
    'F4': 349,  # Fa
    'G4': 392,  # Sol
    'A4': 440,  # La
    'B4': 494,  # Si
    'C5': 523,  # Do (octave supérieur)
}

# Jouer une gamme
for note, freq in NOTES.items():
    print(f"Note: {note} ({freq} Hz)")
    buzzer.play(Tone(freq))
    sleep(0.3)

buzzer.stop()
```

### Mélodies

```python
#!/usr/bin/env python3
"""
melodie.py - Jouer une mélodie
"""

from gpiozero import TonalBuzzer
from gpiozero.tones import Tone
from time import sleep

buzzer = TonalBuzzer(17)

# Notes avec durées
# Format: (fréquence, durée en secondes)
SILENCE = 0

# "Au clair de la lune" (simplifié)
melodie = [
    (262, 0.4),  # Do
    (262, 0.4),  # Do
    (262, 0.4),  # Do
    (294, 0.4),  # Ré
    (330, 0.6),  # Mi
    (SILENCE, 0.1),
    (294, 0.6),  # Ré

    (262, 0.4),  # Do
    (330, 0.4),  # Mi
    (294, 0.4),  # Ré
    (294, 0.4),  # Ré
    (262, 0.8),  # Do
]

print("Au clair de la lune...")

for freq, duree in melodie:
    if freq > 0:
        buzzer.play(Tone(freq))
        sleep(duree)
    else:
        buzzer.stop()
        sleep(duree)

buzzer.stop()
print("Fin !")
```

### Alarme avec buzzer

```python
#!/usr/bin/env python3
"""
alarme_buzzer.py - Sons d'alarme variés
"""

from gpiozero import TonalBuzzer
from gpiozero.tones import Tone
from time import sleep

buzzer = TonalBuzzer(17)

def sirene(duree=5):
    """Effet sirène"""
    import time
    end_time = time.time() + duree

    while time.time() < end_time:
        for freq in range(400, 800, 20):
            buzzer.play(Tone(freq))
            sleep(0.01)
        for freq in range(800, 400, -20):
            buzzer.play(Tone(freq))
            sleep(0.01)

    buzzer.stop()

def beep_alerte(n=3):
    """Bips d'alerte"""
    for _ in range(n):
        buzzer.play(Tone(1000))
        sleep(0.2)
        buzzer.stop()
        sleep(0.2)

def compte_a_rebours(secondes):
    """Compte à rebours avec bips"""
    for i in range(secondes, 0, -1):
        print(i)
        buzzer.play(Tone(500))
        sleep(0.1)
        buzzer.stop()
        sleep(0.9)

    print("TEMPS!")
    sirene(2)

# Test
print("Bips d'alerte")
beep_alerte(3)
sleep(1)

print("Sirène")
sirene(3)
```

---

## 12. Projets pratiques

### Projet 1 : Station météo basique

```python
#!/usr/bin/env python3
"""
station_meteo.py - Station météo avec DHT22 et LED RGB
"""

import adafruit_dht
import board
from gpiozero import RGBLED
from time import sleep
from datetime import datetime
import json

# Configuration
dht = adafruit_dht.DHT22(board.D4)
led = RGBLED(red=17, green=27, blue=22)

# Historique
historique = []

def lire_capteur():
    """Lecture robuste du DHT22"""
    for _ in range(5):
        try:
            return dht.temperature, dht.humidity
        except RuntimeError:
            sleep(0.5)
    return None, None

def couleur_temperature(temp):
    """Couleur LED selon température"""
    if temp < 18:
        return (0, 0, 1)      # Bleu - Froid
    elif temp < 22:
        return (0, 1, 1)      # Cyan - Frais
    elif temp < 26:
        return (0, 1, 0)      # Vert - Confortable
    elif temp < 30:
        return (1, 0.5, 0)    # Orange - Chaud
    else:
        return (1, 0, 0)      # Rouge - Très chaud

def sauvegarder_historique():
    with open('meteo_historique.json', 'w') as f:
        json.dump(historique, f, indent=2)

print("Station Météo")
print("=" * 40)

try:
    while True:
        temp, hum = lire_capteur()

        if temp is not None:
            timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

            # Affichage
            print(f"\n[{timestamp}]")
            print(f"Température: {temp:.1f}°C")
            print(f"Humidité: {hum:.1f}%")

            # Alertes
            if temp > 30:
                print("⚠️  ALERTE: Température élevée!")
            if hum > 80:
                print("⚠️  ALERTE: Humidité élevée!")

            # LED
            led.color = couleur_temperature(temp)

            # Historique
            historique.append({
                'timestamp': timestamp,
                'temperature': temp,
                'humidite': hum
            })

            # Sauvegarder toutes les 10 mesures
            if len(historique) % 10 == 0:
                sauvegarder_historique()

        sleep(30)  # Mesure toutes les 30s

except KeyboardInterrupt:
    led.off()
    sauvegarder_historique()
    print("\nHistorique sauvegardé")
```

### Projet 2 : Radar de recul

```python
#!/usr/bin/env python3
"""
radar_recul.py - Système de radar de recul avec buzzer
"""

from gpiozero import DistanceSensor, TonalBuzzer, RGBLED
from gpiozero.tones import Tone
from time import sleep

# Configuration
capteur = DistanceSensor(echo=24, trigger=23)
buzzer = TonalBuzzer(17)
led = RGBLED(red=18, green=27, blue=22)

# Seuils de distance (cm)
ZONE_DANGER = 20
ZONE_ATTENTION = 50
ZONE_LOIN = 100

def bip(frequence, duree):
    buzzer.play(Tone(frequence))
    sleep(duree)
    buzzer.stop()

print("Radar de recul actif")
print("=" * 30)

try:
    while True:
        distance = capteur.distance * 100  # En cm

        if distance < ZONE_DANGER:
            # DANGER - Rouge, bip continu
            led.color = (1, 0, 0)
            bip(1000, 0.05)
            print(f"⛔ DANGER: {distance:.0f} cm")
            sleep(0.05)

        elif distance < ZONE_ATTENTION:
            # ATTENTION - Orange, bips rapides
            led.color = (1, 0.5, 0)
            bip(800, 0.1)
            print(f"⚠️  ATTENTION: {distance:.0f} cm")
            sleep(0.1)

        elif distance < ZONE_LOIN:
            # OK - Jaune, bips lents
            led.color = (1, 1, 0)
            bip(500, 0.1)
            print(f"🔶 Proche: {distance:.0f} cm")
            sleep(0.4)

        else:
            # Loin - Vert
            led.color = (0, 1, 0)
            print(f"✅ Loin: {distance:.0f} cm")
            sleep(1)

except KeyboardInterrupt:
    buzzer.stop()
    led.off()
    print("\nRadar désactivé")
```

### Projet 3 : Système de sécurité

```python
#!/usr/bin/env python3
"""
securite.py - Système de sécurité PIR + relais + buzzer
"""

from gpiozero import MotionSensor, OutputDevice, Buzzer, LED
from datetime import datetime
from time import sleep
import threading

# Configuration
pir = MotionSensor(17)
relais_lumiere = OutputDevice(27, active_high=False)
buzzer = Buzzer(22)
led_statut = LED(23)

# État du système
systeme_arme = False
alarme_active = False

def activer_alarme():
    global alarme_active
    alarme_active = True

    timestamp = datetime.now().strftime("%H:%M:%S")
    print(f"[{timestamp}] 🚨 ALARME DÉCLENCHÉE!")

    # Activer lumière et buzzer
    relais_lumiere.on()

    while alarme_active:
        buzzer.beep(on_time=0.2, off_time=0.2, n=5)

def mouvement_detecte():
    if systeme_arme and not alarme_active:
        threading.Thread(target=activer_alarme).start()

def desactiver_alarme():
    global alarme_active
    alarme_active = False
    relais_lumiere.off()
    buzzer.off()
    print("Alarme désactivée")

def armer_systeme():
    global systeme_arme
    print("Armement dans 30 secondes...")

    for i in range(30, 0, -1):
        led_statut.blink(on_time=0.1, off_time=0.1, n=1)
        print(f"  {i}...")
        sleep(1)

    systeme_arme = True
    led_statut.on()
    print("✅ SYSTÈME ARMÉ")

def desarmer_systeme():
    global systeme_arme
    systeme_arme = False
    led_statut.off()
    desactiver_alarme()
    print("Système désarmé")

# Événements PIR
pir.when_motion = mouvement_detecte

# Interface console
print("Système de Sécurité")
print("=" * 30)
print("Commandes: A=Armer, D=Désarmer, Q=Quitter")

try:
    while True:
        cmd = input("> ").strip().upper()

        if cmd == 'A':
            if not systeme_arme:
                threading.Thread(target=armer_systeme).start()
            else:
                print("Déjà armé")

        elif cmd == 'D':
            desarmer_systeme()

        elif cmd == 'Q':
            break

except KeyboardInterrupt:
    pass

desarmer_systeme()
print("Au revoir")
```

---

## 13. Exercices

### Exercice 1 : Thermomètre à LED

Créez un thermomètre visuel avec 5 LEDs. Chaque LED représente une plage de 5°C à partir de 15°C.

<details>
<summary>Solution</summary>

```python
from gpiozero import LED
import adafruit_dht
import board
from time import sleep

leds = [LED(17), LED(27), LED(22), LED(23), LED(24)]
dht = adafruit_dht.DHT22(board.D4)

# Seuils: 15, 20, 25, 30, 35+
seuils = [15, 20, 25, 30, 35]

while True:
    try:
        temp = dht.temperature
        if temp:
            print(f"Température: {temp:.1f}°C")
            for i, seuil in enumerate(seuils):
                if temp >= seuil:
                    leds[i].on()
                else:
                    leds[i].off()
    except RuntimeError:
        pass
    sleep(2)
```
</details>

### Exercice 2 : Détecteur de proximité

Créez un système qui change la couleur d'une LED RGB et la fréquence d'un buzzer selon la distance mesurée par le HC-SR04.

<details>
<summary>Solution</summary>

```python
from gpiozero import DistanceSensor, RGBLED, TonalBuzzer
from gpiozero.tones import Tone
from time import sleep

capteur = DistanceSensor(echo=24, trigger=23)
led = RGBLED(17, 27, 22)
buzzer = TonalBuzzer(23)

while True:
    d = capteur.distance * 100

    if d < 10:
        led.color = (1, 0, 0)
        buzzer.play(Tone(1000))
    elif d < 30:
        led.color = (1, 0.5, 0)
        buzzer.play(Tone(500))
    elif d < 50:
        led.color = (0, 1, 0)
        buzzer.play(Tone(250))
    else:
        led.color = (0, 0, 1)
        buzzer.stop()

    sleep(0.1)
    buzzer.stop()
    sleep(0.1)
```
</details>

### Exercice 3 : Servo contrôlé par lumière

Utilisez une photorésistance pour contrôler la position d'un servomoteur (plus de lumière = angle plus grand).

<details>
<summary>Solution</summary>

```python
from gpiozero import AngularServo
from gpiozero.pins.pigpio import PiGPIOFactory
import spidev
from time import sleep

factory = PiGPIOFactory()
servo = AngularServo(18, min_angle=0, max_angle=180, pin_factory=factory)

spi = spidev.SpiDev()
spi.open(0, 0)
spi.max_speed_hz = 1000000

def lire_ldr():
    reponse = spi.xfer2([1, 0x80, 0])
    return ((reponse[1] & 3) << 8) + reponse[2]

while True:
    valeur = lire_ldr()
    angle = (valeur / 1023) * 180
    servo.angle = angle
    print(f"LDR: {valeur} → Angle: {angle:.0f}°")
    sleep(0.1)
```
</details>

### Exercice 4 : Simulateur de respiration

Créez un programme qui simule une respiration sur une LED RGB : le rouge pulse lentement comme un coeur qui bat.

<details>
<summary>Solution</summary>

```python
from gpiozero import RGBLED
import math
from time import sleep

led = RGBLED(17, 27, 22)

# Respiration : cycle de 4 secondes
duree_cycle = 4
pas = 0.05

t = 0
while True:
    # Fonction sinusoïdale pour variation douce
    intensite = (math.sin(t * 2 * math.pi / duree_cycle) + 1) / 2

    # Rouge qui pulse
    led.color = (intensite, 0, 0)

    t += pas
    if t >= duree_cycle:
        t = 0

    sleep(pas)
```
</details>

### Exercice 5 : Chenillard de LEDs avec bouton de direction

5 LEDs en chenillard. Un bouton change la direction, un autre la vitesse.

<details>
<summary>Solution</summary>

```python
from gpiozero import LED, Button
from time import sleep

leds = [LED(17), LED(27), LED(22), LED(23), LED(24)]
btn_direction = Button(5)
btn_vitesse = Button(6)

direction = 1  # 1 ou -1
vitesses = [0.5, 0.2, 0.1, 0.05]
index_vitesse = 0
position = 0

def changer_direction():
    global direction
    direction *= -1
    print(f"Direction: {'→' if direction > 0 else '←'}")

def changer_vitesse():
    global index_vitesse
    index_vitesse = (index_vitesse + 1) % len(vitesses)
    print(f"Vitesse: {vitesses[index_vitesse]}s")

btn_direction.when_pressed = changer_direction
btn_vitesse.when_pressed = changer_vitesse

while True:
    # Éteindre toutes les LEDs
    for led in leds:
        led.off()

    # Allumer la LED courante
    leds[position].on()

    # Déplacer
    position = (position + direction) % len(leds)

    sleep(vitesses[index_vitesse])
```
</details>

---

**Félicitations !** Vous savez maintenant utiliser de nombreux capteurs et actionneurs avec votre Raspberry Pi. Ces composants sont la base de projets plus complexes comme la domotique, la robotique ou les stations de surveillance.

➡️ **Prochain module** : [Module 6 - Communication (I2C, SPI, UART)](../06_Communication/06_cours.md)
