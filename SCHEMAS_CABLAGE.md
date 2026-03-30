# Schémas de Câblage Détaillés

Ce document fournit des schémas de câblage détaillés pour tous les circuits du cours, avec les connexions exactes et les composants nécessaires.

---

## Table des matières

1. [Matériel de base](#1-matériel-de-base)
2. [Circuit LED simple](#2-circuit-led-simple)
3. [Bouton poussoir](#3-bouton-poussoir)
4. [LED RGB](#4-led-rgb)
5. [Capteur DHT22](#5-capteur-dht22)
6. [Capteur ultrason HC-SR04](#6-capteur-ultrason-hc-sr04)
7. [Capteur PIR HC-SR501](#7-capteur-pir-hc-sr501)
8. [Écran OLED SSD1306](#8-écran-oled-ssd1306)
9. [Module RFID RC522](#9-module-rfid-rc522)
10. [ADC MCP3008](#10-adc-mcp3008)
11. [Servomoteur](#11-servomoteur)
12. [Module L298N (moteurs DC)](#12-module-l298n-moteurs-dc)
13. [Module relais](#13-module-relais)
14. [Station météo complète](#14-station-météo-complète)
15. [Robot mobile](#15-robot-mobile)

---

## 1. Matériel de base

### Kit de démarrage recommandé

```
┌─────────────────────────────────────────────────────────────┐
│                    KIT DÉBUTANT                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Composants essentiels :                                    │
│  ══════════════════════                                     │
│                                                             │
│  □ 1x Breadboard 830 points                                │
│  □ 40x Câbles Dupont mâle-femelle                          │
│  □ 20x Câbles Dupont mâle-mâle                             │
│  □ 10x LED (rouge, vert, jaune)                            │
│  □ 10x Résistances 220Ω (rouge-rouge-marron)               │
│  □ 10x Résistances 10kΩ (marron-noir-orange)               │
│  □ 5x Boutons poussoirs tactiles                           │
│  □ 1x Capteur DHT22                                         │
│  □ 1x Capteur HC-SR04                                       │
│  □ 1x Capteur PIR HC-SR501                                  │
│                                                             │
│  Optionnel mais utile :                                     │
│  ═══════════════════════                                    │
│                                                             │
│  □ 1x T-Cobbler + nappe                                    │
│  □ 1x Multimètre                                           │
│  □ 1x LED RGB cathode commune                              │
│  □ 1x Buzzer actif                                         │
│  □ 1x Buzzer passif                                        │
│  □ 2x Servomoteur SG90                                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Repérage des composants

```
RÉSISTANCES - Code couleur :
═══════════════════════════

220Ω  : Rouge - Rouge - Marron - Or
       ┌─────────────────────────┐
       │ ▓▓ ▓▓ █ ░░░░░░░░░░░ ▒▒ │
       └─────────────────────────┘
        R   R  M              Or

330Ω  : Orange - Orange - Marron - Or
1kΩ   : Marron - Noir - Rouge - Or
10kΩ  : Marron - Noir - Orange - Or
100kΩ : Marron - Noir - Jaune - Or


LED - Polarité :
════════════════

      Anode (+)        Cathode (-)
      (longue)         (courte)
         │                │
         │    ┌──────┐    │
         └────┤ LED  ├────┘
              └──────┘
                │
              Méplat
           (côté cathode)

Vue de côté :
    │ │
    │ │  ← Patte longue = Anode (+)
   ┌───┐
   │ ● │
   └───┘
    │
    └── Patte courte = Cathode (-)
```

---

## 2. Circuit LED simple

### Liste des composants
- 1x LED (couleur au choix)
- 1x Résistance 220Ω
- 2x Câbles Dupont

### Schéma de câblage

```
                    RASPBERRY PI
              ┌──────────────────────┐
              │                      │
              │  ┌────────────────┐  │
              │  │ GPIO HEADER    │  │
              │  │                │  │
              │  │ [3V3] [ 5V]    │  │  Pin 1, 2
              │  │ [GP2] [ 5V]    │  │  Pin 3, 4
              │  │ [GP3] [GND]    │  │  Pin 5, 6  ◄── GND
              │  │ [GP4] [TX ]    │  │  Pin 7, 8
              │  │ [GND] [RX ]    │  │  Pin 9, 10
              │  │ [G17] [G18]    │  │  Pin 11, 12 ◄── GPIO 17
              │  │  ...   ...     │  │
              │  └────────────────┘  │
              └──────────────────────┘
                        │  │
                        │  │
              ┌─────────┘  └─────────┐
              │                      │
         GPIO 17                    GND
         (Pin 11)                 (Pin 6)
              │                      │
              │                      │
    BREADBOARD│                      │
    ══════════╪══════════════════════╪═══════════
              │                      │
              │  Colonne A           │  Colonne B
              │                      │
              ▼                      │
           ┌──────┐                  │
           │ 220Ω │  Résistance      │
           └──┬───┘                  │
              │                      │
              ▼                      │
           ┌──────┐                  │
           │ LED  │  Anode (+)       │
           │  ●   │                  │
           └──┬───┘  Cathode (-)     │
              │                      │
              └──────────────────────┘
                     vers GND

    Connexions :
    ════════════
    GPIO 17 (Pin 11) ──► Résistance 220Ω ──► Anode LED (+)
    Cathode LED (-) ──► GND (Pin 6)
```

### Vue sur breadboard

```
    Breadboard (vue du dessus)
    ═══════════════════════════

    Lignes d'alimentation (non utilisées ici)
    + ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ +
    - ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ -

         1  2  3  4  5  6  7  8  9 10 11 12
      a  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      b  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      c  ○  ●══●  ○  ●══●  ○  ○  ○  ○  ○  ○
      d  ○  │  │  ○  │  │  ○  ○  ○  ○  ○  ○
      e  ○  │  │  ○  │  │  ○  ○  ○  ○  ○  ○
         ───┴──┴─────┴──┴────────────────────
      f  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      g  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      h  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      i  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      j  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○

    Légende :
    ● = point de connexion avec composant
    ═ = composant (résistance col 2-3, LED col 5-6)

    Câbles :
    - GPIO 17 ──► colonne 2
    - GND ──► colonne 6
```

---

## 3. Bouton poussoir

### Avec pull-down interne (recommandé)

```
                    RASPBERRY PI
              ┌──────────────────────┐
              │  GPIO 18 (Pin 12)    │
              │  3.3V    (Pin 1)     │
              │  GND     (Pin 6)     │
              └──────────────────────┘
                   │      │
                   │      │
    ═══════════════╪══════╪════════════════════
    BREADBOARD     │      │
                   │      │
                   │      └─────────┐
                   │                │
                   │           ┌────┴────┐
                   │           │  3.3V   │
                   │           └────┬────┘
                   │                │
                   │        ┌───────┴───────┐
                   │        │    BOUTON     │
                   │        │   ┌─────┐     │
                   │        │   │     │     │
                   │        │   └──┬──┘     │
                   │        └──────┼────────┘
                   │               │
                   └───────────────┘
                        vers GPIO 18


    Schéma électrique :
    ════════════════════

         3.3V
          │
          │
    ┌─────┴─────┐
    │  BOUTON   │ (Normalement ouvert)
    └─────┬─────┘
          │
          ├────────── GPIO 18 (avec pull-down interne activé)
          │
          │
         GND (via pull-down interne ~50kΩ)

    Comportement :
    - Bouton relâché : GPIO lit LOW (0)
    - Bouton appuyé  : GPIO lit HIGH (1)
```

### Avec résistance pull-down externe

```
    RASPBERRY PI                    BREADBOARD
    ════════════                    ══════════

    3.3V (Pin 1) ──────────────────┬───────────────┐
                                   │               │
    GPIO 18 (Pin 12) ──────────────┼───────┐       │
                                   │       │       │
    GND (Pin 6) ───────────────────┼───┐   │       │
                                   │   │   │       │
                               ┌───┴───┴───┴───────┴───┐
                               │                       │
                               │    ┌─────────────┐    │
                               │    │   BOUTON    │    │
                               │    │  ┌───────┐  │    │
                               │    │  │       │  │    │
                               │    └──┴───┬───┴──┘    │
                               │           │           │
                               │    ┌──────┴──────┐    │
                               │    │             │    │
                               │    │   10kΩ      │    │
                               │    │  (pull-down)│    │
                               │    │             │    │
                               │    └──────┬──────┘    │
                               │           │           │
                               │          GND          │
                               │                       │
                               └───────────────────────┘

    Connexions détaillées :
    ═══════════════════════

    3.3V ──► Borne 1 du bouton
    Borne 2 du bouton ──► GPIO 18 + Résistance 10kΩ
    Autre bout résistance ──► GND
```

---

## 4. LED RGB

### Cathode commune (la plus répandue)

```
    RASPBERRY PI                         LED RGB
    ════════════                         ═══════

                                    ┌─────────────┐
    GPIO 17 (Pin 11) ──[220Ω]──────►│ R (Rouge)   │
                                    │             │
    GPIO 27 (Pin 13) ──[220Ω]──────►│ G (Vert)    │
                                    │    ┌───┐    │
    GPIO 22 (Pin 15) ──[220Ω]──────►│ B  │LED│    │
                                    │    └───┘    │
    GND (Pin 6) ───────────────────►│ GND(Cathode)│
                                    └─────────────┘

    Brochage LED RGB (vue de dessus, méplat à gauche) :
    ════════════════════════════════════════════════════

           ┌───────────────┐
           │  ┌─────────┐  │
           │  │   ●●●   │  │
           │  │  (RGB)  │  │
           │  └─────────┘  │
           │   │ │ │ │     │
           └───┴─┴─┴─┴─────┘
               │ │ │ │
               │ │ │ └── Bleu
               │ │ └──── GND (Cathode) - patte la plus longue
               │ └────── Vert
               └──────── Rouge

    Sur breadboard :
    ═════════════════

         1  2  3  4  5  6  7  8
      a  ○  ○  ○  ○  ○  ○  ○  ○
      b  ○  ○  ○  ○  ○  ○  ○  ○
      c  ●══●  ○  ○  ○  ○  ○  ○   ← Résistance R (220Ω)
      d  ○  ●  ○  ○  ○  ○  ○  ○
      e  ○  ╔══╪══╪══╗  ○  ○  ○   ← LED RGB (pattes en 2,3,4,5)
         ───╫──╫──╫──╫─────────
      f  ○  R  G  K  B  ○  ○  ○   ← R=Rouge, G=Vert, K=Cathode, B=Bleu
      g  ○  ●══●  ○  ○  ○  ○  ○   ← Résistance G (220Ω)
      h  ○  ○  ○  ●══●  ○  ○  ○   ← Résistance B (220Ω)
      i  ○  ○  ○  ○  ○  ○  ○  ○
      j  ○  ○  ○  ○  ○  ○  ○  ○

    Câbles :
    - GPIO 17 → col 1 (résistance R)
    - GPIO 27 → col 1 (résistance G via rangée f)
    - GPIO 22 → col 6 (résistance B)
    - GND → col 4 (cathode)
```

---

## 5. Capteur DHT22

```
    RASPBERRY PI                          DHT22
    ════════════                          ═════

                                    ┌───────────────┐
                                    │               │
    3.3V (Pin 1) ─────────────────►│ VCC (pin 1)   │
                                    │               │
    GPIO 4 (Pin 7) ───────────────►│ DATA (pin 2)  │
                                    │               │
                                    │ NC (pin 3)    │ (Non connecté)
                                    │               │
    GND (Pin 6) ──────────────────►│ GND (pin 4)   │
                                    │               │
                                    └───────────────┘


    Vue de face du DHT22 :
    ═══════════════════════

         ┌─────────────────┐
         │  ┌───────────┐  │
         │  │ ░░░░░░░░░ │  │  ← grille de ventilation
         │  │ ░░░░░░░░░ │  │
         │  └───────────┘  │
         │                 │
         │  1   2   3   4  │
         └──┬───┬───┬───┬──┘
            │   │   │   │
           VCC DATA NC  GND
           (+) (S)     (-)

    Note : Certains modules ont seulement 3 pins
    (VCC, DATA, GND) avec pull-up intégré.


    Avec résistance pull-up externe (optionnel) :
    ═══════════════════════════════════════════════

         3.3V ────────┬─────────────── VCC (DHT22)
                      │
                   [10kΩ]  ← Pull-up
                      │
         GPIO 4 ──────┴─────────────── DATA (DHT22)

         GND ───────────────────────── GND (DHT22)
```

---

## 6. Capteur ultrason HC-SR04

### IMPORTANT : Le HC-SR04 fonctionne en 5V !

```
    ⚠️  ATTENTION : Diviseur de tension obligatoire sur ECHO
    ════════════════════════════════════════════════════════

    Le signal ECHO sort en 5V, mais les GPIO du Pi
    ne tolèrent que 3.3V maximum !


    RASPBERRY PI                         HC-SR04
    ════════════                         ═══════

    5V (Pin 2) ────────────────────────► VCC

    GPIO 23 (Pin 16) ──────────────────► TRIG

                           ┌───[1kΩ]───► ECHO
                           │
    GPIO 24 (Pin 18) ◄─────┤
                           │
                        [2.2kΩ]
                           │
    GND (Pin 6) ◄──────────┴───────────► GND


    Schéma du diviseur de tension :
    ════════════════════════════════

                    ECHO (5V)
                       │
                       │
                    [1kΩ]  R1
                       │
                       ├─────────► GPIO 24 (≈3.3V)
                       │
                    [2.2kΩ] R2
                       │
                       │
                      GND

    Calcul : Vout = 5V × (R2 / (R1 + R2))
                  = 5V × (2.2 / 3.2)
                  = 3.44V ✓ (acceptable)


    Vue du HC-SR04 (face avant) :
    ══════════════════════════════

         ┌──────────────────────────┐
         │   ┌────┐      ┌────┐    │
         │   │ TX │      │ RX │    │
         │   │ ◯  │      │ ◯  │    │
         │   └────┘      └────┘    │
         │                         │
         │  VCC  TRIG  ECHO  GND   │
         └───┬────┬────┬────┬──────┘
             │    │    │    │

    Câblage sur breadboard :
    ═════════════════════════

         1  2  3  4  5  6  7  8  9 10
      a  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      b  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      c  ●  ●  ●  ●  ○  ○  ○  ○  ○  ○  ← HC-SR04 (VCC,TRIG,ECHO,GND)
      d  │  │  │  │  ○  ○  ○  ○  ○  ○
      e  │  │  ●══●  ○  ○  ○  ○  ○  ○  ← R1 (1kΩ) col 3-4
         ─│──│──│──│──────────────────
      f  │  │  │  ●══●  ○  ○  ○  ○  ○  ← R2 (2.2kΩ) col 4-5
      g  │  │  │  │  │  ○  ○  ○  ○  ○
      h  │  │  │  │  │  ○  ○  ○  ○  ○
      i  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○
      j  ○  ○  ○  ○  ○  ○  ○  ○  ○  ○

    Câbles du Pi :
    - 5V → col 1 (VCC)
    - GPIO 23 → col 2 (TRIG)
    - GPIO 24 → col 4 (point milieu diviseur)
    - GND → col 5 (fin R2) + col 4 (GND capteur)
```

---

## 7. Capteur PIR HC-SR501

```
    RASPBERRY PI                         HC-SR501
    ════════════                         ════════

                                    ┌─────────────────┐
                                    │   ┌─────────┐   │
                                    │   │ Lentille│   │
                                    │   │ Fresnel │   │
                                    │   └─────────┘   │
    5V (Pin 2) ───────────────────►│                 │
                                    │   [●] [●]      │ ← Potentiomètres
    GPIO 17 (Pin 11) ◄─────────────│   Sens  Délai  │
                                    │                 │
    GND (Pin 6) ──────────────────►│  VCC OUT GND   │
                                    └───┬───┬───┬───┘
                                        │   │   │

    Note : La sortie OUT est déjà en 3.3V,
    pas besoin de diviseur de tension.


    Vue de dessous (broches) :
    ═══════════════════════════

         ┌─────────────────┐
         │                 │
         │  ●       ●      │  ← Potentiomètres de réglage
         │ Sensibilité     │
         │         Délai   │
         │                 │
         │   ┌───────┐     │
         │   │Jumper │     │  ← Mode H ou L
         │   └───────┘     │
         │                 │
         │  VCC  OUT  GND  │
         └───┬───┬───┬─────┘
             │   │   │
            (+) (S) (-)
            5V  3V3


    Réglages des potentiomètres :
    ══════════════════════════════

    Sensibilité (gauche) :
    - Tourner dans le sens horaire → plus sensible (distance max ~7m)
    - Tourner dans le sens anti-horaire → moins sensible (~3m)

    Délai (droite) :
    - Sens horaire → délai long (jusqu'à ~300s)
    - Sens anti-horaire → délai court (~5s)

    Jumper de mode :
    - Position H : mode répétition (reste HIGH tant que mouvement)
    - Position L : mode déclenchement unique (une impulsion par détection)
```

---

## 8. Écran OLED SSD1306

```
    RASPBERRY PI                        SSD1306 OLED
    ════════════                        ════════════

                                    ┌────────────────┐
                                    │ ┌────────────┐ │
                                    │ │            │ │
                                    │ │   ÉCRAN    │ │
                                    │ │   128×64   │ │
                                    │ │            │ │
                                    │ └────────────┘ │
    3.3V (Pin 1) ─────────────────►│ VCC            │
                                    │                │
    GND (Pin 6) ──────────────────►│ GND            │
                                    │                │
    GPIO 2/SDA (Pin 3) ───────────►│ SDA            │
                                    │                │
    GPIO 3/SCL (Pin 5) ───────────►│ SCL            │
                                    │                │
                                    └────────────────┘

    Connexion I2C :
    ════════════════

    Le SSD1306 utilise le bus I2C :
    - Adresse par défaut : 0x3C (parfois 0x3D)
    - Pas besoin de résistances pull-up externes
      (déjà sur le module)


    Brochage selon le module :
    ═══════════════════════════

    Module 4 pins :           Module 7 pins :
    ┌─────┐                   ┌─────┐
    │GND  │                   │GND  │
    │VCC  │                   │VCC  │
    │SCL  │                   │D0/SCK│ → SCL (mode I2C)
    │SDA  │                   │D1/SDA│ → SDA (mode I2C)
    └─────┘                   │RES  │ → 3.3V ou GPIO (reset)
                              │DC   │ → GND (mode I2C)
                              │CS   │ → GND (mode I2C)
                              └─────┘


    Vérification I2C :
    ════════════════════

    $ sudo i2cdetect -y 1

         0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
    00:          -- -- -- -- -- -- -- -- -- -- -- -- --
    10: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
    20: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
    30: -- -- -- -- -- -- -- -- -- -- -- -- 3c -- -- --
                                            ↑
                              Adresse de l'écran OLED
```

---

## 9. Module RFID RC522

```
    RASPBERRY PI                          RC522
    ════════════                          ═════

    3.3V (Pin 1) ────────────────────────► 3.3V

    GND (Pin 6) ─────────────────────────► GND

    GPIO 8/CE0 (Pin 24) ─────────────────► SDA (SS)

    GPIO 11/SCLK (Pin 23) ───────────────► SCK

    GPIO 10/MOSI (Pin 19) ───────────────► MOSI

    GPIO 9/MISO (Pin 21) ────────────────► MISO

    GPIO 25 (Pin 22) ────────────────────► RST

                                           IRQ (non connecté)


    Vue du module RC522 :
    ══════════════════════

    ┌────────────────────────────────┐
    │                                │
    │    ┌────────────────────┐      │
    │    │                    │      │
    │    │      ANTENNE       │      │
    │    │       RFID         │      │
    │    │                    │      │
    │    └────────────────────┘      │
    │                                │
    │  SDA SCK MOSI MISO IRQ GND RST 3V3
    │   │   │   │    │   │   │   │   │
    └───┴───┴───┴────┴───┴───┴───┴───┘


    Tableau de connexion complet :
    ═══════════════════════════════

    ┌──────────────┬────────────────┬─────────────┐
    │   RC522      │  Raspberry Pi  │    Pin      │
    ├──────────────┼────────────────┼─────────────┤
    │   3.3V       │     3.3V       │     1       │
    │   RST        │     GPIO 25    │    22       │
    │   GND        │     GND        │     6       │
    │   IRQ        │   (non utilisé)│     -       │
    │   MISO       │     GPIO 9     │    21       │
    │   MOSI       │     GPIO 10    │    19       │
    │   SCK        │     GPIO 11    │    23       │
    │   SDA (SS)   │     GPIO 8     │    24       │
    └──────────────┴────────────────┴─────────────┘

    ⚠️  IMPORTANT : Ne pas connecter en 5V !
    Le RC522 fonctionne uniquement en 3.3V.
```

---

## 10. ADC MCP3008

```
    RASPBERRY PI                          MCP3008
    ════════════                          ═══════

                                    ┌─────────────────┐
                                    │                 │
    3.3V (Pin 1) ──────────────────►│ VDD    ┌──┐ CH0│◄── Capteur analogique
                                    │        │  │    │
    3.3V (Pin 1) ──────────────────►│ VREF   │  │ CH1│◄── (autres entrées)
                                    │        │  │    │
    GND (Pin 6) ───────────────────►│ AGND   │  │ CH2│
                                    │        │  │    │
    GPIO 11/SCLK (Pin 23) ─────────►│ CLK    │  │ CH3│
                                    │        │U │    │
    GPIO 10/MOSI (Pin 19) ─────────►│ DIN    │  │ CH4│
                                    │        │  │    │
    GPIO 9/MISO (Pin 21) ◄─────────│ DOUT   │  │ CH5│
                                    │        │  │    │
    GPIO 8/CE0 (Pin 24) ───────────►│ CS     │  │ CH6│
                                    │        │  │    │
    GND (Pin 6) ───────────────────►│ DGND   └──┘ CH7│
                                    │                 │
                                    └─────────────────┘


    Brochage du MCP3008 (DIP-16) :
    ═══════════════════════════════

                ┌────────────────┐
         CH0 ──►│ 1           16 │◄── VDD (3.3V)
         CH1 ──►│ 2           15 │◄── VREF (3.3V)
         CH2 ──►│ 3           14 │◄── AGND
         CH3 ──►│ 4  MCP3008  13 │◄── CLK
         CH4 ──►│ 5           12 │◄── DOUT
         CH5 ──►│ 6           11 │◄── DIN
         CH6 ──►│ 7           10 │◄── CS
         CH7 ──►│ 8            9 │◄── DGND
                └────────────────┘


    Exemple : LDR (photorésistance) sur CH0 :
    ═══════════════════════════════════════════

         3.3V
          │
          │
        [LDR]  ← Photorésistance
          │
          ├───────────► CH0 (MCP3008)
          │
        [10kΩ]  ← Résistance de référence
          │
          │
         GND

    Plus il y a de lumière → LDR diminue → tension CH0 augmente
```

---

## 11. Servomoteur

```
    RASPBERRY PI                         SERVOMOTEUR SG90
    ════════════                         ═════════════════

                                        ┌───────────────┐
                                        │     ┌───┐     │
                                        │     │ ○ │     │ ← Palonnier
    5V (Pin 2) ────────────────────────►│     └───┘     │
         ↑                              │ ┌───────────┐ │
      (ou alim externe pour            │ │           │ │
       plusieurs servos)               │ │   Servo   │ │
                                        │ │           │ │
    GPIO 18 (Pin 12) ──────────────────►│ └───────────┘ │
         ↑                              │               │
      (GPIO avec PWM matériel)         │  ┌─┬─┬─┐      │
                                        │  │ │ │ │      │
    GND (Pin 6) ───────────────────────►│  └─┴─┴─┘      │
                                        └───────────────┘

    Couleurs des fils :
    ════════════════════

    ┌─────────────────────────────────────────────┐
    │  Couleur        │   Fonction   │   Broche   │
    ├─────────────────┼──────────────┼────────────┤
    │  Orange/Jaune   │   Signal     │   GPIO     │
    │  Rouge          │   VCC (+)    │   5V       │
    │  Marron/Noir    │   GND (-)    │   GND      │
    └─────────────────────────────────────────────┘


    Signal PWM :
    ═════════════

    Le servomoteur standard attend un signal PWM de 50Hz (période 20ms).

    Position selon largeur d'impulsion :

    0° :    ├─┤                              │  ~1ms
            └──────────────────────────────┘  19ms

    90° :   ├───┤                            │  ~1.5ms
            └──────────────────────────────┘  18.5ms

    180° :  ├─────┤                          │  ~2ms
            └──────────────────────────────┘  18ms

            │←───────── 20ms ────────────→│


    Alimentation pour plusieurs servos :
    ══════════════════════════════════════

    ⚠️  Ne pas alimenter plusieurs servos depuis le Pi !
    Utiliser une alimentation externe 5V.

                          ┌──────────────┐
                          │   Alim 5V    │
                          │   externe    │
                          └──────┬───────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                  │                  │
         ┌────┴────┐        ┌────┴────┐        ┌────┴────┐
         │ Servo 1 │        │ Servo 2 │        │ Servo 3 │
         └────┬────┘        └────┬────┘        └────┬────┘
              │                  │                  │
         GPIO 12            GPIO 13            GPIO 18

         │                                          │
         └────────────── GND commun ───────────────┘
                              │
                        GND du Pi
```

---

## 12. Module L298N (moteurs DC)

```
    RASPBERRY PI                              L298N
    ════════════                              ═════

                                    ┌─────────────────────────┐
                                    │  ┌───┐        ┌───┐    │
    Batterie/Alim externe ─────────►│  │   │ HEAT   │   │    │
    (7-12V)                         │  │   │  SINK  │   │    │
                                    │  └───┘        └───┘    │
                                    │                        │
    GND (Pi) + GND (Alim) ─────────►│ GND                    │
                                    │                        │
    (5V) ◄─────────────────────────│ 5V (sortie si jumper)  │
                                    │                        │
    GPIO 17 (Pin 11) ──────────────►│ IN1          ┌──────┐  │
                                    │              │MOTEUR│  │
    GPIO 27 (Pin 13) ──────────────►│ IN2          │  A   │  │
                                    │              └──┬───┘  │
    GPIO 22 (Pin 15) ──────────────►│ ENA (PWM)      │OUT1│  │
                                    │                │OUT2│  │
    GPIO 23 (Pin 16) ──────────────►│ IN3          ┌──────┐  │
                                    │              │MOTEUR│  │
    GPIO 24 (Pin 18) ──────────────►│ IN4          │  B   │  │
                                    │              └──┬───┘  │
    GPIO 25 (Pin 22) ──────────────►│ ENB (PWM)      │OUT3│  │
                                    │                │OUT4│  │
                                    └─────────────────────────┘


    Bornier du L298N :
    ════════════════════

    ┌─────────────────────────────────────────────────────┐
    │                                                     │
    │  [OUT1] [OUT2]              [OUT3] [OUT4]          │
    │     │     │                    │     │             │
    │     └──┬──┘                    └──┬──┘             │
    │        │                          │                │
    │    MOTEUR A                   MOTEUR B             │
    │                                                     │
    │  ┌─────────────────────────────────────────────┐   │
    │  │  +12V    GND    +5V                         │   │
    │  └────┬──────┬──────┬──────────────────────────┘   │
    │       │      │      │                              │
    │    Alim   Masse   Sortie 5V                       │
    │   7-12V          (si jumper)                      │
    │                                                     │
    │  [ENA] [IN1] [IN2]  [IN3] [IN4] [ENB]             │
    │                                                     │
    └─────────────────────────────────────────────────────┘


    Table de vérité (Moteur A) :
    ═════════════════════════════

    ┌──────────────────────────────────────┐
    │  ENA  │  IN1  │  IN2  │   Action     │
    ├───────┼───────┼───────┼──────────────┤
    │  LOW  │   X   │   X   │   Stop       │
    │  HIGH │  HIGH │  LOW  │   Avant      │
    │  HIGH │  LOW  │  HIGH │   Arrière    │
    │  HIGH │  HIGH │  HIGH │   Freinage   │
    │  HIGH │  LOW  │  LOW  │   Roue libre │
    │  PWM  │  HIGH │  LOW  │   Avant (%)  │
    └──────────────────────────────────────┘


    Jumpers :
    ══════════

    [ENA] Jumper : Si présent, moteur A toujours à 100%
                   Retirer pour contrôle PWM

    [ENB] Jumper : Idem pour moteur B

    [5V]  Jumper : Si présent et alim >7V, le régulateur
                   fournit 5V sur la broche 5V
                   (peut alimenter le Pi)
```

---

## 13. Module relais

```
    RASPBERRY PI                          MODULE RELAIS
    ════════════                          ═════════════

                                    ┌────────────────────────┐
                                    │  ┌────────────────┐    │
                                    │  │     RELAIS     │    │
                                    │  │   ┌────────┐   │    │
    5V (Pin 2) ───────────────────►│  │   │ ═══   │   │    │
                                    │  │   │   ○   │   │    │
    GND (Pin 6) ──────────────────►│  │   └────────┘   │    │
                                    │  └────────────────┘    │
    GPIO 17 (Pin 11) ─────────────►│                        │
                                    │   VCC  GND  IN1  (IN2) │
                                    │                        │
                                    │   COM   NO   NC        │
                                    │    │    │    │         │
                                    └────┴────┴────┴─────────┘
                                         │    │    │
                                         │    │    │
                                      CHARGE SECTEUR
                                      (ATTENTION!)


    Terminaux haute tension :
    ══════════════════════════

    COM (Common)     : Commun - toujours connecté
    NO  (Normally Open)   : Normalement ouvert - fermé quand activé
    NC  (Normally Closed) : Normalement fermé - ouvert quand activé


    ⚠️  DANGER HAUTE TENSION ⚠️
    ═══════════════════════════

    Le côté COM/NO/NC peut être connecté au secteur 230V.

    PRÉCAUTIONS :
    • Ne JAMAIS toucher les bornes quand c'est branché
    • Toujours couper l'alimentation avant de manipuler
    • Utiliser des câbles appropriés (section 1.5mm² min)
    • Faire vérifier par un électricien si doute


    Exemple : Lampe 230V avec relais :
    ════════════════════════════════════

                    Secteur 230V
                    ────┬────
                        │ Phase
                        │
                   ┌────┴────┐
                   │   COM   │
                   │         │
                   │   NO ───┼───────┐
                   │         │       │
                   │   NC    │   ┌───┴───┐
                   └─────────┘   │ LAMPE │
                                 └───┬───┘
                        │            │
                        │ Neutre     │
                    ────┴────────────┘


    Logique du module (active LOW typiquement) :
    ═════════════════════════════════════════════

    GPIO = HIGH (3.3V) → Relais OFF (LED éteinte)
    GPIO = LOW  (0V)   → Relais ON  (LED allumée, clic)

    Note : Certains modules sont active HIGH.
    Vérifier avec votre module spécifique.


    Pour modules active LOW en Python :
    ════════════════════════════════════

    from gpiozero import OutputDevice

    # active_high=False pour inverser la logique
    relais = OutputDevice(17, active_high=False)

    relais.on()   # Active le relais
    relais.off()  # Désactive le relais
```

---

## 14. Station météo complète

```
    ┌─────────────────────────────────────────────────────────────┐
    │                    STATION MÉTÉO COMPLÈTE                    │
    └─────────────────────────────────────────────────────────────┘

                            RASPBERRY PI
                    ┌─────────────────────────────┐
                    │                             │
                    │  3.3V ──┬─────────────────┬─┼──► DHT22 VCC
                    │         │                 │ │
                    │         │                 │ └──► OLED VCC
                    │         │                 │
                    │         └─────────────────┼────► BMP280 VIN
                    │                           │
                    │  5V ──────────────────────┼────► (réservé)
                    │                           │
                    │  GND ──┬──────────────────┼──► DHT22 GND
                    │        │                  │
                    │        ├──────────────────┼──► OLED GND
                    │        │                  │
                    │        └──────────────────┼──► BMP280 GND
                    │                           │
                    │  GPIO 2 (SDA) ────────────┼──► OLED SDA
                    │           │               │      │
                    │           └───────────────┼──────┴─► BMP280 SDA
                    │                           │
                    │  GPIO 3 (SCL) ────────────┼──► OLED SCL
                    │           │               │      │
                    │           └───────────────┼──────┴─► BMP280 SCL
                    │                           │
                    │  GPIO 4 ──────────────────┼───────► DHT22 DATA
                    │                           │
                    └─────────────────────────────┘


    Bus I2C partagé :
    ══════════════════

    Le BMP280 et l'OLED partagent le même bus I2C.
    Ils ont des adresses différentes :

    • OLED SSD1306 : 0x3C
    • BMP280       : 0x76 (ou 0x77)

    Vérifier avec : sudo i2cdetect -y 1


    Liste des composants :
    ═══════════════════════

    □ 1x DHT22 (température + humidité)
    □ 1x BMP280 (pression + température)
    □ 1x OLED SSD1306 128×64 (affichage)
    □ Câbles Dupont
    □ (Optionnel) LDR + MCP3008 pour luminosité


    Schéma fonctionnel :
    ═════════════════════

    ┌─────────┐     ┌─────────┐     ┌─────────┐
    │  DHT22  │     │ BMP280  │     │  OLED   │
    │         │     │         │     │         │
    │ Temp    │     │ Pression│     │ Écran   │
    │ Humid   │     │ Temp    │     │ 128×64  │
    └────┬────┘     └────┬────┘     └────┬────┘
         │               │               │
         │ (GPIO)        │ (I2C)         │ (I2C)
         │               │               │
    ┌────┴───────────────┴───────────────┴────┐
    │              RASPBERRY PI               │
    │                                         │
    │  ┌─────────────────────────────────┐   │
    │  │        Programme Python          │   │
    │  │  • Lire capteurs                 │   │
    │  │  • Calculer tendances            │   │
    │  │  • Afficher sur OLED             │   │
    │  │  • Enregistrer en base           │   │
    │  │  • Serveur web (optionnel)       │   │
    │  └─────────────────────────────────┘   │
    └─────────────────────────────────────────┘
```

---

## 15. Robot mobile

```
    ┌─────────────────────────────────────────────────────────────┐
    │                      ROBOT MOBILE 2 ROUES                    │
    └─────────────────────────────────────────────────────────────┘

    Vue de dessus :
    ════════════════

              ┌─────────────────────────────────┐
              │         HC-SR04 (avant)         │
              │            ┌───┐                │
              │            │◯ ◯│                │
              │            └───┘                │
              │                                 │
         ┌────┼──┐                         ┌────┼──┐
         │MOTEUR│                          │MOTEUR│
         │  G   │                          │  D   │
         │ ═══  │                          │ ═══  │
         └────┬──┘                         └────┬──┘
              │    ┌─────────────────┐         │
              │    │   RASPBERRY PI  │         │
              │    │                 │         │
              │    │    ┌───────┐    │         │
              │    │    │ L298N │    │         │
              │    │    └───────┘    │         │
              │    │                 │         │
              │    │  ┌───────────┐  │         │
              │    │  │ Batterie  │  │         │
              │    │  │   Pack    │  │         │
              │    │  └───────────┘  │         │
              │    └─────────────────┘         │
              │                                │
              │         [Roue libre]           │
              │            ◯                   │
              └────────────────────────────────┘


    Connexions :
    ═════════════

    RASPBERRY PI              L298N                 MOTEURS
    ════════════              ═════                 ═══════

    GPIO 17 ─────────────────► IN1 ─────┐
                                        ├────────► MOTEUR GAUCHE
    GPIO 27 ─────────────────► IN2 ─────┘          (OUT1, OUT2)

    GPIO 22 ─────────────────► ENA (PWM vitesse gauche)

    GPIO 23 ─────────────────► IN3 ─────┐
                                        ├────────► MOTEUR DROIT
    GPIO 24 ─────────────────► IN4 ─────┘          (OUT3, OUT4)

    GPIO 25 ─────────────────► ENB (PWM vitesse droite)

    GND ─────────────────────► GND


    RASPBERRY PI              HC-SR04
    ════════════              ═══════

    5V ──────────────────────► VCC
    GPIO 5 ──────────────────► TRIG
    GPIO 6 ◄──[Diviseur]─────► ECHO (avec diviseur 1k/2k)
    GND ─────────────────────► GND


    Alimentation :
    ═══════════════

                    ┌──────────────────┐
                    │   Pack batteries │
                    │   6×AA (9V)      │
                    │   ou LiPo 2S     │
                    └────────┬─────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
               ┌────┴────┐       ┌────┴────┐
               │  L298N  │       │   Pi    │
               │  +12V   │       │  (via   │
               └─────────┘       │  5V du  │
                                 │  L298N) │
                                 └─────────┘


    Châssis typique :
    ══════════════════

    Composants nécessaires :

    □ 1x Châssis robot 2WD (avec supports)
    □ 2x Moteurs DC avec réducteur
    □ 2x Roues
    □ 1x Roue folle (bille ou roue libre)
    □ 1x L298N
    □ 1x HC-SR04
    □ 1x Support de piles
    □ Entretoises et vis
    □ Câbles et connecteurs


    Code de contrôle des directions :
    ══════════════════════════════════

    ┌────────────────────────────────────────────┐
    │  Action    │ Gauche (IN1/IN2) │ Droit (IN3/IN4) │
    ├────────────┼──────────────────┼─────────────────┤
    │  Avancer   │   HIGH / LOW     │   HIGH / LOW    │
    │  Reculer   │   LOW  / HIGH    │   LOW  / HIGH   │
    │  Gauche    │   LOW  / HIGH    │   HIGH / LOW    │
    │  Droite    │   HIGH / LOW     │   LOW  / HIGH   │
    │  Stop      │   LOW  / LOW     │   LOW  / LOW    │
    └────────────────────────────────────────────┘
```

---

## Notes importantes

### Conseils de câblage

1. **Toujours vérifier deux fois** avant de mettre sous tension
2. **Ne jamais connecter 5V** directement sur un GPIO
3. **Utiliser des résistances** appropriées pour les LEDs
4. **Masses communes** : tous les GND doivent être reliés
5. **Alimentations séparées** : pour moteurs et servos multiples

### Code couleur des câbles (convention)

| Couleur | Usage |
|---------|-------|
| Rouge | VCC / 5V / 3.3V |
| Noir | GND / Masse |
| Autres | Signaux (GPIO, données) |

### Résolution de problèmes

- **Composant ne fonctionne pas** : Vérifier polarité, alimentation, connexions
- **Valeurs erratiques** : Vérifier les masses communes, ajouter condensateurs
- **Pi redémarre** : Surcharge électrique, utiliser alimentation séparée

---

*Ces schémas sont fournis à titre éducatif. Adaptez-les à vos composants spécifiques.*
