# Module 6 : Communication (I2C, SPI, UART)

## Table des matières

1. [Introduction aux protocoles de communication](#1-introduction-aux-protocoles-de-communication)
2. [Protocole I2C](#2-protocole-i2c)
3. [Écran OLED SSD1306 (I2C)](#3-écran-oled-ssd1306-i2c)
4. [Capteur de pression BMP280 (I2C)](#4-capteur-de-pression-bmp280-i2c)
5. [Protocole SPI](#5-protocole-spi)
6. [Module RFID RC522 (SPI)](#6-module-rfid-rc522-spi)
7. [ADC MCP3008 (SPI)](#7-adc-mcp3008-spi)
8. [Protocole UART/Serial](#8-protocole-uartserial)
9. [Communication avec Arduino](#9-communication-avec-arduino)
10. [Bluetooth](#10-bluetooth)
11. [Projets pratiques](#11-projets-pratiques)
12. [Exercices](#12-exercices)

---

## 1. Introduction aux protocoles de communication

### Pourquoi des protocoles ?

Les GPIO simples permettent des signaux ON/OFF. Pour transférer des données complexes (valeurs de capteurs, texte, images), on utilise des **protocoles de communication**.

```
GPIO Simple :
   HIGH ──────────────────
   LOW  ──────────────────
        = 1 bit d'information

Protocole :
   ═══╦═══╦═══╦═══╦═══╦═══
   ─1─┴─0─┴─1─┴─1─┴─0─┴─1─
        = données structurées
```

### Comparaison des protocoles

| Protocole | Fils | Vitesse | Distance | Complexité | Périphériques |
|-----------|------|---------|----------|------------|---------------|
| **I2C** | 2 | Moyenne | Courte (<1m) | Moyenne | Multiples (adresses) |
| **SPI** | 4+ | Rapide | Courte (<1m) | Simple | Multiples (CS) |
| **UART** | 2 | Variable | Longue | Simple | Point à point |
| **1-Wire** | 1 | Lente | Longue | Simple | Multiples |

### Activation sur Raspberry Pi

```bash
# Ouvrir la configuration
sudo raspi-config

# Aller dans : Interface Options
# Activer : I2C, SPI, Serial Port

# Ou éditer directement /boot/config.txt
sudo nano /boot/config.txt

# Ajouter/décommenter :
dtparam=i2c_arm=on
dtparam=spi=on
enable_uart=1

# Redémarrer
sudo reboot
```

---

## 2. Protocole I2C

### Principe de fonctionnement

**I2C** (Inter-Integrated Circuit) utilise 2 fils :
- **SDA** (Serial Data) : données bidirectionnelles
- **SCL** (Serial Clock) : horloge de synchronisation

```
                                    VCC (3.3V)
                                      │
                                    R1│ R2
                                   4.7k│4.7k  (Pull-up)
                                      │  │
 ┌──────────────────────────┬─────────┴──┴────────────┐
 │                          │                          │
 │    Raspberry Pi          │    Périphérique I2C     │
 │                          │    (ex: capteur)         │
 │    GPIO 2 (SDA) ─────────┼────────── SDA            │
 │    GPIO 3 (SCL) ─────────┼────────── SCL            │
 │    GND ──────────────────┼────────── GND            │
 │                          │                          │
 └──────────────────────────┴──────────────────────────┘

Plusieurs périphériques peuvent partager le même bus :

    SDA ────────┬────────┬────────┬────────
                │        │        │
            Capteur1  Capteur2  Écran
            (0x48)    (0x76)   (0x3C)
                │        │        │
    SCL ────────┴────────┴────────┴────────
```

### Adresses I2C

Chaque périphérique I2C a une **adresse unique** (7 bits, 0x00-0x7F) :

| Périphérique | Adresse typique |
|--------------|-----------------|
| OLED SSD1306 | 0x3C ou 0x3D |
| BMP280/BME280 | 0x76 ou 0x77 |
| ADS1115 (ADC) | 0x48-0x4B |
| PCF8574 (I/O) | 0x20-0x27 |
| DS3231 (RTC) | 0x68 |

### Détecter les périphériques I2C

```bash
# Installer i2c-tools
sudo apt install i2c-tools

# Scanner le bus I2C 1 (default sur Pi)
sudo i2cdetect -y 1
```

Sortie exemple :
```
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:          -- -- -- -- -- -- -- -- -- -- -- -- --
10: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- 3c -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- 76 --
```
→ Périphériques trouvés aux adresses 0x3C et 0x76

### Bibliothèque smbus2

```python
#!/usr/bin/env python3
"""
i2c_basique.py - Communication I2C basique
"""

from smbus2 import SMBus

# Ouvrir le bus I2C 1
bus = SMBus(1)

# Lire un octet à l'adresse 0x76, registre 0xD0
adresse = 0x76
registre = 0xD0
valeur = bus.read_byte_data(adresse, registre)
print(f"Registre 0x{registre:02X} = 0x{valeur:02X}")

# Écrire un octet
bus.write_byte_data(adresse, registre, 0x55)

# Lire plusieurs octets
donnees = bus.read_i2c_block_data(adresse, registre, 8)
print(f"Données : {donnees}")

# Fermer le bus
bus.close()
```

---

## 3. Écran OLED SSD1306 (I2C)

### Présentation

L'écran OLED SSD1306 est très populaire :
- Résolution : 128×64 ou 128×32 pixels
- Contraste élevé, faible consommation
- Interface I2C ou SPI

### Connexion

```
    Raspberry Pi                OLED SSD1306
   ┌────────────┐              ┌─────────────┐
   │            │              │             │
   │   3.3V ────┼──────────────┤ VCC         │
   │            │              │             │
   │   GND ─────┼──────────────┤ GND         │
   │            │              │             │
   │  GPIO 2 ───┼──────────────┤ SDA         │
   │   (SDA)    │              │             │
   │  GPIO 3 ───┼──────────────┤ SCL         │
   │   (SCL)    │              │             │
   └────────────┘              └─────────────┘
```

### Installation des bibliothèques

```bash
# Bibliothèque luma.oled
pip3 install luma.oled

# Dépendances système
sudo apt install python3-pil python3-numpy
```

### Affichage de texte

```python
#!/usr/bin/env python3
"""
oled_texte.py - Afficher du texte sur écran OLED
"""

from luma.core.interface.serial import i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
from PIL import ImageFont
import time

# Initialiser l'écran
serial = i2c(port=1, address=0x3C)
device = ssd1306(serial)

# Police par défaut
font_defaut = ImageFont.load_default()

# Ou police TrueType personnalisée
# font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 14)

# Afficher du texte
with canvas(device) as draw:
    draw.text((0, 0), "Hello, World!", font=font_defaut, fill="white")
    draw.text((0, 20), "Raspberry Pi", font=font_defaut, fill="white")
    draw.text((0, 40), "Module OLED", font=font_defaut, fill="white")

time.sleep(5)
```

### Affichage dynamique

```python
#!/usr/bin/env python3
"""
oled_dynamique.py - Affichage dynamique (horloge)
"""

from luma.core.interface.serial import i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
from PIL import ImageFont
from datetime import datetime
import time

serial = i2c(port=1, address=0x3C)
device = ssd1306(serial)

try:
    while True:
        now = datetime.now()

        with canvas(device) as draw:
            # Date
            date_str = now.strftime("%d/%m/%Y")
            draw.text((20, 10), date_str, fill="white")

            # Heure (grande police)
            heure_str = now.strftime("%H:%M:%S")
            draw.text((25, 30), heure_str, fill="white")

        time.sleep(1)

except KeyboardInterrupt:
    device.clear()
```

### Dessiner des formes

```python
#!/usr/bin/env python3
"""
oled_formes.py - Dessiner des formes
"""

from luma.core.interface.serial import i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
import time

serial = i2c(port=1, address=0x3C)
device = ssd1306(serial)

with canvas(device) as draw:
    # Rectangle
    draw.rectangle((0, 0, 50, 30), outline="white", fill=None)

    # Rectangle plein
    draw.rectangle((60, 0, 110, 30), outline="white", fill="white")

    # Cercle (ellipse avec même largeur/hauteur)
    draw.ellipse((0, 35, 30, 63), outline="white", fill=None)

    # Cercle plein
    draw.ellipse((40, 35, 70, 63), outline="white", fill="white")

    # Ligne
    draw.line((80, 35, 127, 63), fill="white")

    # Triangle (polygone)
    draw.polygon([(95, 35), (127, 35), (111, 63)], outline="white")

time.sleep(5)
```

### Afficher une image

```python
#!/usr/bin/env python3
"""
oled_image.py - Afficher une image
"""

from luma.core.interface.serial import i2c
from luma.oled.device import ssd1306
from PIL import Image
import time

serial = i2c(port=1, address=0x3C)
device = ssd1306(serial)

# Charger une image (doit être convertie en 1-bit)
image = Image.open("logo.png")
image = image.convert("1")  # Noir et blanc
image = image.resize((128, 64))  # Adapter à l'écran

# Afficher
device.display(image)

time.sleep(5)
```

### Station météo sur OLED

```python
#!/usr/bin/env python3
"""
oled_meteo.py - Afficher données météo sur OLED
"""

from luma.core.interface.serial import i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
import adafruit_dht
import board
import time

serial = i2c(port=1, address=0x3C)
device = ssd1306(serial)
dht = adafruit_dht.DHT22(board.D4)

def dessiner_thermometre(draw, x, y, temp):
    """Dessine un mini thermomètre"""
    # Corps du thermomètre
    draw.rectangle((x, y, x+10, y+40), outline="white")
    # Bulbe
    draw.ellipse((x-2, y+35, x+12, y+50), outline="white", fill="white")
    # Niveau (basé sur température 0-40°C)
    niveau = int((temp / 40) * 30)
    draw.rectangle((x+2, y+35-niveau, x+8, y+35), fill="white")

while True:
    try:
        temp = dht.temperature
        hum = dht.humidity

        if temp is not None and hum is not None:
            with canvas(device) as draw:
                # Titre
                draw.text((30, 0), "METEO", fill="white")
                draw.line((0, 12, 127, 12), fill="white")

                # Température
                draw.text((0, 20), f"Temp:", fill="white")
                draw.text((50, 20), f"{temp:.1f}°C", fill="white")

                # Humidité
                draw.text((0, 35), f"Hum:", fill="white")
                draw.text((50, 35), f"{hum:.1f}%", fill="white")

                # Mini thermomètre
                dessiner_thermometre(draw, 110, 15, temp)

    except RuntimeError:
        pass

    time.sleep(3)
```

---

## 4. Capteur de pression BMP280 (I2C)

### Présentation

Le BMP280 mesure :
- Pression atmosphérique : 300-1100 hPa
- Température : -40 à +85°C
- Altitude (calculée à partir de la pression)

### Connexion

```
    Raspberry Pi                 BMP280
   ┌────────────┐              ┌────────┐
   │            │              │        │
   │   3.3V ────┼──────────────┤ VIN    │
   │   GND ─────┼──────────────┤ GND    │
   │  GPIO 2 ───┼──────────────┤ SDA    │
   │  GPIO 3 ───┼──────────────┤ SCL    │
   │            │              │        │
   └────────────┘              └────────┘

Adresse I2C : 0x76 (ou 0x77 si SDO connecté à VCC)
```

### Installation

```bash
pip3 install adafruit-circuitpython-bmp280
```

### Lecture des données

```python
#!/usr/bin/env python3
"""
bmp280.py - Lecture du capteur BMP280
"""

import board
import adafruit_bmp280
import time

# Créer l'objet I2C
i2c = board.I2C()

# Créer le capteur BMP280
bmp280 = adafruit_bmp280.Adafruit_BMP280_I2C(i2c, address=0x76)

# Pression au niveau de la mer (pour calcul altitude)
# Ajustez selon votre localisation
bmp280.sea_level_pressure = 1013.25

while True:
    temperature = bmp280.temperature
    pression = bmp280.pressure
    altitude = bmp280.altitude

    print(f"Température : {temperature:.1f} °C")
    print(f"Pression : {pression:.1f} hPa")
    print(f"Altitude : {altitude:.1f} m")
    print("-" * 30)

    time.sleep(2)
```

### Station météo complète (BMP280 + OLED)

```python
#!/usr/bin/env python3
"""
station_complete.py - BMP280 + OLED
"""

import board
import adafruit_bmp280
from luma.core.interface.serial import i2c as luma_i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
import time

# I2C pour BMP280
i2c_bus = board.I2C()
bmp280 = adafruit_bmp280.Adafruit_BMP280_I2C(i2c_bus, address=0x76)
bmp280.sea_level_pressure = 1013.25

# OLED
serial = luma_i2c(port=1, address=0x3C)
device = ssd1306(serial)

def barre_pression(draw, y, pression):
    """Barre de pression (970-1040 hPa)"""
    largeur = int(((pression - 970) / 70) * 120)
    largeur = max(0, min(120, largeur))
    draw.rectangle((4, y, 4 + largeur, y + 8), fill="white")
    draw.rectangle((4, y, 124, y + 8), outline="white")

while True:
    temp = bmp280.temperature
    pression = bmp280.pressure
    altitude = bmp280.altitude

    with canvas(device) as draw:
        draw.text((0, 0), "STATION METEO", fill="white")
        draw.line((0, 12, 127, 12), fill="white")

        draw.text((0, 16), f"Temp: {temp:.1f}°C", fill="white")
        draw.text((0, 28), f"Press: {pression:.0f} hPa", fill="white")
        draw.text((0, 40), f"Alt: {altitude:.0f} m", fill="white")

        # Barre de pression
        barre_pression(draw, 54, pression)

    time.sleep(5)
```

---

## 5. Protocole SPI

### Principe de fonctionnement

**SPI** (Serial Peripheral Interface) utilise 4 fils :

| Signal | Direction | Fonction |
|--------|-----------|----------|
| **MOSI** | Master→Slave | Données du maître vers esclave |
| **MISO** | Slave→Master | Données de l'esclave vers maître |
| **SCLK** | Master→Slave | Horloge |
| **CS/SS** | Master→Slave | Chip Select (sélection) |

```
                             MOSI
    Raspberry Pi ────────────────────► Périphérique
      (Master)   ◄───────────────────   (Slave)
                             MISO
                 ─────────────────────►
                             SCLK
                 ─────────────────────►
                             CS

Pour plusieurs périphériques :

         MOSI ────────┬───────────┬───────────
         MISO ────────┼───────────┼───────────
         SCLK ────────┼───────────┼───────────
                      │           │
         CS0  ────────┤           │
                  Périph.1        │
         CS1  ────────────────────┤
                              Périph.2
```

### Pins SPI du Raspberry Pi

| Fonction | GPIO | Broche physique |
|----------|------|-----------------|
| MOSI | GPIO 10 | Pin 19 |
| MISO | GPIO 9 | Pin 21 |
| SCLK | GPIO 11 | Pin 23 |
| CE0 | GPIO 8 | Pin 24 |
| CE1 | GPIO 7 | Pin 26 |

### Activation du SPI

```bash
# Via raspi-config
sudo raspi-config
# → Interface Options → SPI → Enable

# Vérifier
ls /dev/spidev*
# Devrait afficher : /dev/spidev0.0  /dev/spidev0.1
```

### Bibliothèque spidev

```python
#!/usr/bin/env python3
"""
spi_basique.py - Communication SPI basique
"""

import spidev

# Créer l'objet SPI
spi = spidev.SpiDev()

# Ouvrir bus 0, device 0 (CE0)
spi.open(0, 0)

# Configuration
spi.max_speed_hz = 1000000  # 1 MHz
spi.mode = 0                # Mode SPI (0, 1, 2, 3)

# Envoyer et recevoir (full-duplex)
donnees_envoi = [0x01, 0x02, 0x03]
donnees_reception = spi.xfer2(donnees_envoi)
print(f"Reçu : {donnees_reception}")

# Fermer
spi.close()
```

---

## 6. Module RFID RC522 (SPI)

### Présentation

Le module RC522 permet de lire/écrire des tags RFID 13.56 MHz (cartes Mifare, badges NFC).

### Connexion

```
    Raspberry Pi                RC522
   ┌────────────┐           ┌──────────┐
   │            │           │          │
   │   3.3V ────┼───────────┤ 3.3V     │
   │            │           │          │
   │ GPIO 8 ────┼───────────┤ SDA (SS) │
   │   (CE0)    │           │          │
   │ GPIO 11 ───┼───────────┤ SCK      │
   │   (SCLK)   │           │          │
   │ GPIO 10 ───┼───────────┤ MOSI     │
   │            │           │          │
   │ GPIO 9 ────┼───────────┤ MISO     │
   │            │           │          │
   │ GPIO 25 ───┼───────────┤ RST      │
   │            │           │          │
   │   GND ─────┼───────────┤ GND      │
   │            │           │          │
   └────────────┘           └──────────┘
```

### Installation

```bash
pip3 install mfrc522
```

### Lecture d'un tag RFID

```python
#!/usr/bin/env python3
"""
rfid_lecture.py - Lire l'UID d'une carte RFID
"""

from mfrc522 import SimpleMFRC522
import RPi.GPIO as GPIO

lecteur = SimpleMFRC522()

print("Approchez une carte RFID...")

try:
    while True:
        # Lire la carte
        id_carte, texte = lecteur.read()

        print(f"\nCarte détectée !")
        print(f"ID : {id_carte}")
        print(f"Données : {texte}")

except KeyboardInterrupt:
    GPIO.cleanup()
```

### Écriture sur un tag

```python
#!/usr/bin/env python3
"""
rfid_ecriture.py - Écrire sur une carte RFID
"""

from mfrc522 import SimpleMFRC522
import RPi.GPIO as GPIO

lecteur = SimpleMFRC522()

try:
    texte = input("Texte à écrire : ")
    print("Approchez la carte pour écrire...")

    lecteur.write(texte)
    print("Écriture réussie !")

except KeyboardInterrupt:
    pass

finally:
    GPIO.cleanup()
```

### Système de contrôle d'accès

```python
#!/usr/bin/env python3
"""
controle_acces.py - Système de contrôle d'accès RFID
"""

from mfrc522 import SimpleMFRC522
from gpiozero import LED, Buzzer
import RPi.GPIO as GPIO
import time

# Configuration
lecteur = SimpleMFRC522()
led_verte = LED(17)
led_rouge = LED(27)
buzzer = Buzzer(22)

# Cartes autorisées (remplacez par vos IDs)
CARTES_AUTORISEES = {
    1234567890: "Alice",
    9876543210: "Bob",
    5555555555: "Admin",
}

def acces_autorise(nom):
    """Accès accordé"""
    print(f"✅ Accès autorisé pour {nom}")
    led_verte.on()
    buzzer.beep(on_time=0.1, n=1)
    time.sleep(2)
    led_verte.off()

def acces_refuse():
    """Accès refusé"""
    print("❌ Accès refusé !")
    led_rouge.on()
    buzzer.beep(on_time=0.1, off_time=0.1, n=3)
    time.sleep(2)
    led_rouge.off()

print("Système de contrôle d'accès")
print("===========================")
print("Approchez votre badge...")

try:
    while True:
        # Lire la carte
        id_carte, _ = lecteur.read_no_block()

        if id_carte:
            if id_carte in CARTES_AUTORISEES:
                acces_autorise(CARTES_AUTORISEES[id_carte])
            else:
                acces_refuse()

            # Attendre que la carte soit retirée
            time.sleep(2)

        time.sleep(0.1)

except KeyboardInterrupt:
    print("\nArrêt du système")

finally:
    GPIO.cleanup()
```

---

## 7. ADC MCP3008 (SPI)

### Présentation

Le MCP3008 est un convertisseur analogique-numérique (ADC) :
- 8 canaux d'entrée
- Résolution 10 bits (0-1023)
- Interface SPI

Il permet de lire des capteurs analogiques (photorésistance, potentiomètre, etc.).

### Connexion

```
    Raspberry Pi                  MCP3008
   ┌────────────┐               ┌─────────┐
   │            │               │         │
   │   3.3V ────┼───────────────┤ VDD     │
   │   3.3V ────┼───────────────┤ VREF    │
   │   GND ─────┼───────────────┤ AGND    │
   │   GND ─────┼───────────────┤ DGND    │
   │            │               │         │
   │ GPIO 11 ───┼───────────────┤ CLK     │
   │   (SCLK)   │               │         │
   │ GPIO 9 ────┼───────────────┤ DOUT    │
   │   (MISO)   │               │         │
   │ GPIO 10 ───┼───────────────┤ DIN     │
   │   (MOSI)   │               │         │
   │ GPIO 8 ────┼───────────────┤ CS      │
   │   (CE0)    │               │         │
   │            │               │         │
   │            │       ┌───────┤ CH0     │ ← Capteur analogique
   │            │       │       │ CH1-CH7 │
   └────────────┘      GND      └─────────┘
```

### Lecture avec spidev

```python
#!/usr/bin/env python3
"""
mcp3008.py - Lecture de l'ADC MCP3008
"""

import spidev
import time

# Initialiser SPI
spi = spidev.SpiDev()
spi.open(0, 0)
spi.max_speed_hz = 1000000

def lire_canal(canal):
    """Lit la valeur sur un canal (0-7)"""
    if canal < 0 or canal > 7:
        return -1

    # Commande MCP3008 : start bit + single/diff + canal
    commande = [1, (8 + canal) << 4, 0]
    reponse = spi.xfer2(commande)

    # Extraire la valeur 10 bits
    valeur = ((reponse[1] & 3) << 8) + reponse[2]
    return valeur

try:
    while True:
        for canal in range(8):
            valeur = lire_canal(canal)
            tension = (valeur / 1023) * 3.3
            print(f"CH{canal}: {valeur:4d} ({tension:.2f}V)", end="  ")
        print()
        time.sleep(0.5)

except KeyboardInterrupt:
    spi.close()
```

### Avec gpiozero

```python
#!/usr/bin/env python3
"""
mcp3008_gpiozero.py - MCP3008 avec gpiozero
"""

from gpiozero import MCP3008
from time import sleep

# Créer les canaux
# Utilise CE0 par défaut
pot = MCP3008(channel=0)
ldr = MCP3008(channel=1)

while True:
    # .value retourne 0.0 - 1.0
    print(f"Potentiomètre: {pot.value:.2f}")
    print(f"LDR: {ldr.value:.2f}")
    print()
    sleep(0.5)
```

### Joystick analogique

```python
#!/usr/bin/env python3
"""
joystick.py - Joystick analogique via MCP3008
"""

from gpiozero import MCP3008, Button
from time import sleep

# Joystick sur CH0 (X), CH1 (Y), bouton sur GPIO
axe_x = MCP3008(channel=0)
axe_y = MCP3008(channel=1)
bouton = Button(17)

def position_vers_direction(x, y):
    """Convertit position en direction"""
    # Centre autour de 0.5
    x = x - 0.5
    y = y - 0.5

    directions = []
    if y < -0.2:
        directions.append("HAUT")
    if y > 0.2:
        directions.append("BAS")
    if x < -0.2:
        directions.append("GAUCHE")
    if x > 0.2:
        directions.append("DROITE")

    return " + ".join(directions) if directions else "CENTRE"

while True:
    x = axe_x.value
    y = axe_y.value
    btn = "APPUYÉ" if bouton.is_pressed else ""

    direction = position_vers_direction(x, y)
    print(f"X:{x:.2f} Y:{y:.2f} → {direction} {btn}")

    sleep(0.1)
```

---

## 8. Protocole UART/Serial

### Principe

**UART** (Universal Asynchronous Receiver/Transmitter) est une communication série point-à-point :

```
    Appareil A                    Appareil B
   ┌──────────┐                 ┌──────────┐
   │          │     TX → RX     │          │
   │       TX ├─────────────────┤ RX       │
   │          │                 │          │
   │       RX ├─────────────────┤ TX       │
   │          │     RX ← TX     │          │
   │      GND ├─────────────────┤ GND      │
   │          │                 │          │
   └──────────┘                 └──────────┘

Note : TX de A vers RX de B (croisé)
```

### Configuration UART

```bash
# Désactiver la console série (si nécessaire)
sudo raspi-config
# → Interface Options → Serial Port
# Login shell over serial: No
# Serial port hardware enabled: Yes

# Vérifier
ls -l /dev/serial*
# /dev/serial0 → ttyS0 (mini UART) ou ttyAMA0 (PL011)
```

### Bibliothèque pyserial

```bash
pip3 install pyserial
```

### Communication série basique

```python
#!/usr/bin/env python3
"""
serial_basique.py - Communication série basique
"""

import serial
import time

# Ouvrir le port série
ser = serial.Serial(
    port='/dev/serial0',
    baudrate=9600,
    timeout=1
)

# Vérifier que le port est ouvert
if ser.is_open:
    print("Port série ouvert")

# Envoyer des données
ser.write(b"Hello Serial!\n")

# Recevoir des données
while True:
    if ser.in_waiting > 0:
        ligne = ser.readline().decode('utf-8').strip()
        print(f"Reçu: {ligne}")
    time.sleep(0.1)

ser.close()
```

### Module GPS (UART)

De nombreux modules GPS communiquent en UART (protocole NMEA).

```python
#!/usr/bin/env python3
"""
gps_nmea.py - Lecture d'un module GPS
"""

import serial
import pynmea2

ser = serial.Serial('/dev/serial0', baudrate=9600, timeout=1)

print("Lecture GPS...")

while True:
    try:
        ligne = ser.readline().decode('utf-8', errors='ignore').strip()

        if ligne.startswith('$GPGGA'):  # Position
            msg = pynmea2.parse(ligne)
            print(f"Latitude: {msg.latitude}")
            print(f"Longitude: {msg.longitude}")
            print(f"Altitude: {msg.altitude} {msg.altitude_units}")
            print(f"Satellites: {msg.num_sats}")
            print("-" * 30)

    except pynmea2.ParseError:
        pass
```

---

## 9. Communication avec Arduino

### Pourquoi Arduino + Raspberry Pi ?

| Raspberry Pi | Arduino |
|--------------|---------|
| OS Linux complet | Temps réel strict |
| Python, réseau | PWM précis, ADC natif |
| Puissance de calcul | Faible consommation |
| Connectivité | I/O rapides |

Combinaison idéale : Pi pour logique/réseau, Arduino pour capteurs/actionneurs temps réel.

### Communication UART

```
    Raspberry Pi                Arduino
   ┌────────────┐            ┌──────────┐
   │            │            │          │
   │ GPIO 14 ───┼────────────┤ RX       │
   │   (TX)     │            │          │
   │ GPIO 15 ───┼────────────┤ TX       │
   │   (RX)     │            │          │
   │   GND ─────┼────────────┤ GND      │
   │            │            │          │
   └────────────┘            └──────────┘

⚠️ Raspberry Pi = 3.3V, Arduino Uno = 5V
   Utilisez un diviseur de tension sur TX Arduino !
```

### Code Arduino

```cpp
// arduino_capteur.ino
// Envoie les données des capteurs au Pi

void setup() {
    Serial.begin(9600);
    pinMode(A0, INPUT);  // Capteur analogique
    pinMode(2, INPUT);   // Bouton
}

void loop() {
    int capteur = analogRead(A0);
    int bouton = digitalRead(2);

    // Format : "CAPTEUR:valeur,BOUTON:etat\n"
    Serial.print("CAPTEUR:");
    Serial.print(capteur);
    Serial.print(",BOUTON:");
    Serial.println(bouton);

    delay(100);
}
```

### Code Raspberry Pi

```python
#!/usr/bin/env python3
"""
recevoir_arduino.py - Recevoir données de l'Arduino
"""

import serial
import time

ser = serial.Serial('/dev/serial0', 9600, timeout=1)

print("En attente de données Arduino...")

while True:
    if ser.in_waiting > 0:
        ligne = ser.readline().decode('utf-8').strip()

        # Parser : "CAPTEUR:512,BOUTON:1"
        try:
            parties = ligne.split(',')
            for partie in parties:
                nom, valeur = partie.split(':')
                print(f"{nom} = {valeur}")
        except:
            print(f"Ligne invalide: {ligne}")

    time.sleep(0.05)
```

### Communication I2C avec Arduino

L'Arduino peut être esclave I2C :

**Arduino (esclave) :**
```cpp
// arduino_i2c_slave.ino
#include <Wire.h>

#define SLAVE_ADDRESS 0x08

int capteurValeur = 0;

void setup() {
    Wire.begin(SLAVE_ADDRESS);
    Wire.onRequest(envoyerDonnees);
    Wire.onReceive(recevoirDonnees);
}

void loop() {
    capteurValeur = analogRead(A0);
    delay(100);
}

void envoyerDonnees() {
    // Envoyer la valeur du capteur (2 octets)
    byte high = capteurValeur >> 8;
    byte low = capteurValeur & 0xFF;
    Wire.write(high);
    Wire.write(low);
}

void recevoirDonnees(int numBytes) {
    while (Wire.available()) {
        char c = Wire.read();
        // Traiter les commandes reçues
        if (c == 'L') {
            digitalWrite(13, HIGH);  // LED on
        } else if (c == 'l') {
            digitalWrite(13, LOW);   // LED off
        }
    }
}
```

**Raspberry Pi (maître) :**
```python
#!/usr/bin/env python3
"""
pi_i2c_master.py - Communication I2C avec Arduino
"""

from smbus2 import SMBus

ARDUINO_ADDR = 0x08
bus = SMBus(1)

# Lire le capteur (2 octets)
data = bus.read_i2c_block_data(ARDUINO_ADDR, 0, 2)
valeur = (data[0] << 8) + data[1]
print(f"Valeur capteur: {valeur}")

# Envoyer une commande (allumer LED)
bus.write_byte(ARDUINO_ADDR, ord('L'))    # LED on

# Attendre
import time
time.sleep(1)

bus.write_byte(ARDUINO_ADDR, ord('l'))    # LED off

bus.close()
```

---

## 10. Bluetooth

### Types de Bluetooth

| Type | Usage | Portée | Débit |
|------|-------|--------|-------|
| **Classic** | Audio, SPP | ~10m | 1-3 Mbps |
| **BLE** (Low Energy) | IoT, capteurs | ~50m | 1 Mbps |

### Activation du Bluetooth

```bash
# Vérifier l'état
sudo systemctl status bluetooth

# Activer
sudo systemctl enable bluetooth
sudo systemctl start bluetooth

# Outils
sudo apt install bluez bluez-tools
```

### Scanner les périphériques

```bash
# Activer le scan
bluetoothctl
> power on
> agent on
> scan on

# Lister les appareils trouvés
> devices

# Appairer
> pair XX:XX:XX:XX:XX:XX
> trust XX:XX:XX:XX:XX:XX
> connect XX:XX:XX:XX:XX:XX

> quit
```

### Communication série Bluetooth (SPP)

```python
#!/usr/bin/env python3
"""
bluetooth_spp.py - Communication Bluetooth série
"""

import bluetooth

# Scanner
print("Recherche d'appareils Bluetooth...")
appareils = bluetooth.discover_devices(duration=8, lookup_names=True)

for addr, nom in appareils:
    print(f"  {addr} - {nom}")

# Se connecter à un appareil
adresse_cible = "XX:XX:XX:XX:XX:XX"
port = 1  # Port SPP

sock = bluetooth.BluetoothSocket(bluetooth.RFCOMM)
sock.connect((adresse_cible, port))

print("Connecté !")

# Envoyer
sock.send("Hello Bluetooth!")

# Recevoir
data = sock.recv(1024)
print(f"Reçu: {data.decode()}")

sock.close()
```

### Serveur Bluetooth

```python
#!/usr/bin/env python3
"""
bluetooth_serveur.py - Serveur Bluetooth SPP
"""

import bluetooth

serveur = bluetooth.BluetoothSocket(bluetooth.RFCOMM)
serveur.bind(("", bluetooth.PORT_ANY))
serveur.listen(1)

port = serveur.getsockname()[1]

# Enregistrer le service
uuid = "00001101-0000-1000-8000-00805F9B34FB"  # SPP
bluetooth.advertise_service(
    serveur, "MonService",
    service_id=uuid,
    service_classes=[uuid, bluetooth.SERIAL_PORT_CLASS],
    profiles=[bluetooth.SERIAL_PORT_PROFILE]
)

print(f"En attente de connexion sur le port {port}...")

client, info = serveur.accept()
print(f"Connexion de {info}")

while True:
    data = client.recv(1024)
    if not data:
        break
    print(f"Reçu: {data.decode()}")
    client.send(data)  # Echo

client.close()
serveur.close()
```

---

## 11. Projets pratiques

### Projet 1 : Afficheur de notifications (OLED + Bluetooth)

```python
#!/usr/bin/env python3
"""
notif_bluetooth.py - Recevoir des notifications par Bluetooth et les afficher
"""

from luma.core.interface.serial import i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
import bluetooth
from collections import deque
import threading
import time

# OLED
serial = i2c(port=1, address=0x3C)
device = ssd1306(serial)

# File de notifications
notifications = deque(maxlen=4)
lock = threading.Lock()

def serveur_bluetooth():
    """Thread du serveur Bluetooth"""
    serveur = bluetooth.BluetoothSocket(bluetooth.RFCOMM)
    serveur.bind(("", bluetooth.PORT_ANY))
    serveur.listen(1)

    uuid = "00001101-0000-1000-8000-00805F9B34FB"
    bluetooth.advertise_service(serveur, "NotifPi", service_id=uuid)

    print("Serveur Bluetooth démarré")

    while True:
        client, _ = serveur.accept()
        while True:
            try:
                data = client.recv(1024)
                if not data:
                    break
                message = data.decode().strip()
                with lock:
                    notifications.append(message)
            except:
                break
        client.close()

def afficher_ecran():
    """Thread d'affichage"""
    while True:
        with lock:
            msgs = list(notifications)

        with canvas(device) as draw:
            draw.text((0, 0), "NOTIFICATIONS", fill="white")
            draw.line((0, 12, 127, 12), fill="white")

            for i, msg in enumerate(msgs[-3:]):
                draw.text((0, 16 + i * 16), f"• {msg[:18]}", fill="white")

        time.sleep(0.5)

# Démarrer les threads
threading.Thread(target=serveur_bluetooth, daemon=True).start()
afficher_ecran()
```

### Projet 2 : Station capteurs multi-protocoles

```python
#!/usr/bin/env python3
"""
multi_capteurs.py - Lire plusieurs capteurs via différents protocoles
"""

import board
import adafruit_bmp280
from gpiozero import MCP3008
from luma.core.interface.serial import i2c as luma_i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
import adafruit_dht
import time

# I2C : BMP280 (pression)
i2c_bus = board.I2C()
bmp280 = adafruit_bmp280.Adafruit_BMP280_I2C(i2c_bus, address=0x76)

# SPI : MCP3008 (lumière via LDR)
ldr = MCP3008(channel=0)

# GPIO : DHT22 (température/humidité)
dht = adafruit_dht.DHT22(board.D4)

# OLED
serial = luma_i2c(port=1, address=0x3C)
device = ssd1306(serial)

while True:
    # Collecter les données
    donnees = {}

    # BMP280
    donnees['pression'] = bmp280.pressure
    donnees['temp_bmp'] = bmp280.temperature

    # LDR
    donnees['lumiere'] = ldr.value * 100

    # DHT22
    try:
        donnees['temp_dht'] = dht.temperature
        donnees['humidite'] = dht.humidity
    except:
        donnees['temp_dht'] = None
        donnees['humidite'] = None

    # Afficher sur OLED
    with canvas(device) as draw:
        draw.text((0, 0), "CAPTEURS MULTI", fill="white")
        draw.line((0, 12, 127, 12), fill="white")

        draw.text((0, 16), f"Press: {donnees['pression']:.0f} hPa", fill="white")

        if donnees['temp_dht']:
            draw.text((0, 28), f"Temp: {donnees['temp_dht']:.1f}°C", fill="white")
            draw.text((0, 40), f"Hum: {donnees['humidite']:.1f}%", fill="white")

        draw.text((0, 52), f"Lum: {donnees['lumiere']:.0f}%", fill="white")

    # Log console
    print("-" * 40)
    for cle, valeur in donnees.items():
        print(f"{cle}: {valeur}")

    time.sleep(5)
```

### Projet 3 : Badge RFID avec journalisation

```python
#!/usr/bin/env python3
"""
badge_log.py - Système de badge avec historique sur OLED
"""

from mfrc522 import SimpleMFRC522
from luma.core.interface.serial import i2c as luma_i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
import RPi.GPIO as GPIO
from datetime import datetime
import json
import time

# RFID
lecteur = SimpleMFRC522()

# OLED
serial = luma_i2c(port=1, address=0x3C)
device = ssd1306(serial)

# Base de données utilisateurs
UTILISATEURS = {
    1234567890: "Alice",
    9876543210: "Bob",
}

# Historique
historique = []

def charger_historique():
    global historique
    try:
        with open('badgeage.json', 'r') as f:
            historique = json.load(f)
    except:
        historique = []

def sauvegarder_historique():
    with open('badgeage.json', 'w') as f:
        json.dump(historique[-100:], f)  # Garder les 100 derniers

def afficher_statut(message, succes=True):
    """Affiche un message sur l'OLED"""
    with canvas(device) as draw:
        draw.text((0, 0), "BADGEUSE", fill="white")
        draw.line((0, 12, 127, 12), fill="white")

        if succes:
            draw.rectangle((0, 20, 127, 50), outline="white", fill="white")
            draw.text((10, 28), message[:18], fill="black")
        else:
            draw.rectangle((0, 20, 127, 50), outline="white")
            draw.text((10, 28), message[:18], fill="white")

        # Derniers badgeages
        draw.text((0, 55), f"Total: {len(historique)} badgeage(s)", fill="white")

def attente():
    """Écran d'attente"""
    with canvas(device) as draw:
        draw.text((0, 0), "BADGEUSE", fill="white")
        draw.line((0, 12, 127, 12), fill="white")
        draw.text((5, 25), "Approchez votre", fill="white")
        draw.text((25, 40), "badge...", fill="white")

charger_historique()

print("Système de badge actif")

try:
    while True:
        attente()

        # Lecture non-bloquante
        id_carte = lecteur.read_id_no_block()

        if id_carte:
            timestamp = datetime.now().strftime("%d/%m %H:%M")

            if id_carte in UTILISATEURS:
                nom = UTILISATEURS[id_carte]
                historique.append({
                    'id': id_carte,
                    'nom': nom,
                    'date': timestamp
                })
                sauvegarder_historique()

                afficher_statut(f"Bonjour {nom}!", True)
                print(f"[{timestamp}] Badge: {nom}")
            else:
                afficher_statut("Badge inconnu", False)
                print(f"[{timestamp}] Badge inconnu: {id_carte}")

            time.sleep(3)

        time.sleep(0.1)

except KeyboardInterrupt:
    print("\nArrêt du système")

finally:
    GPIO.cleanup()
    device.clear()
```

---

## 12. Exercices

### Exercice 1 : Thermomètre OLED

Affichez la température d'un DHT22 avec une barre de progression sur l'OLED.

<details>
<summary>Solution</summary>

```python
from luma.core.interface.serial import i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
import adafruit_dht
import board
import time

serial = i2c(port=1, address=0x3C)
device = ssd1306(serial)
dht = adafruit_dht.DHT22(board.D4)

while True:
    try:
        temp = dht.temperature
        if temp:
            barre = int((temp / 40) * 100)
            with canvas(device) as draw:
                draw.text((0, 0), f"Temperature: {temp:.1f}C", fill="white")
                draw.rectangle((10, 30, 10 + barre, 50), fill="white")
                draw.rectangle((10, 30, 110, 50), outline="white")
    except:
        pass
    time.sleep(2)
```
</details>

### Exercice 2 : Compteur d'accès RFID

Comptez et affichez le nombre de passages de chaque carte sur l'OLED.

<details>
<summary>Solution</summary>

```python
from mfrc522 import SimpleMFRC522
from luma.core.interface.serial import i2c as luma_i2c
from luma.oled.device import ssd1306
from luma.core.render import canvas
import RPi.GPIO as GPIO
from collections import defaultdict
import time

lecteur = SimpleMFRC522()
serial = luma_i2c(port=1, address=0x3C)
device = ssd1306(serial)

compteurs = defaultdict(int)

try:
    while True:
        id_carte = lecteur.read_id_no_block()
        if id_carte:
            compteurs[id_carte] += 1

            with canvas(device) as draw:
                draw.text((0, 0), "COMPTEUR BADGES", fill="white")
                y = 16
                for carte_id, count in list(compteurs.items())[-3:]:
                    draw.text((0, y), f"{carte_id}: {count}x", fill="white")
                    y += 16

            time.sleep(2)
        time.sleep(0.1)
except KeyboardInterrupt:
    GPIO.cleanup()
```
</details>

### Exercice 3 : Jauge lumière MCP3008 + LED RGB

Utilisez le MCP3008 pour lire une LDR et ajustez la couleur d'une LED RGB.

<details>
<summary>Solution</summary>

```python
from gpiozero import MCP3008, RGBLED
from time import sleep

ldr = MCP3008(channel=0)
led = RGBLED(17, 27, 22)

while True:
    valeur = ldr.value

    if valeur < 0.3:
        led.color = (0, 0, 1)  # Bleu = sombre
    elif valeur < 0.6:
        led.color = (0, 1, 0)  # Vert = moyen
    else:
        led.color = (1, 1, 0)  # Jaune = lumineux

    print(f"Lumière: {valeur:.2f}")
    sleep(0.2)
```
</details>

### Exercice 4 : Pont Arduino-Pi

Créez un système où l'Arduino envoie des données de capteurs au Pi via UART, et le Pi répond avec des commandes.

<details>
<summary>Solution Arduino</summary>

```cpp
void setup() {
    Serial.begin(9600);
    pinMode(13, OUTPUT);
}

void loop() {
    int capteur = analogRead(A0);
    Serial.print("V:");
    Serial.println(capteur);

    if (Serial.available()) {
        char cmd = Serial.read();
        if (cmd == 'H') digitalWrite(13, HIGH);
        if (cmd == 'L') digitalWrite(13, LOW);
    }
    delay(100);
}
```
</details>

<details>
<summary>Solution Raspberry Pi</summary>

```python
import serial
import time

ser = serial.Serial('/dev/serial0', 9600, timeout=1)

while True:
    if ser.in_waiting:
        ligne = ser.readline().decode().strip()
        if ligne.startswith("V:"):
            valeur = int(ligne[2:])
            print(f"Capteur: {valeur}")
            if valeur > 500:
                ser.write(b'H')
            else:
                ser.write(b'L')
    time.sleep(0.05)
```
</details>

---

**Félicitations !** Vous maîtrisez maintenant les protocoles de communication I2C, SPI et UART. Ces compétences vous permettent de connecter une grande variété de capteurs, écrans et autres périphériques à votre Raspberry Pi.

➡️ **Prochain module** : [Module 7 - Caméra et Multimédia](../07_Camera_et_Multimedia/07_cours.md)
