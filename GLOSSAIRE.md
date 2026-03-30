# Glossaire des Termes Techniques - Raspberry Pi

Ce glossaire définit les termes techniques utilisés dans ce cours.

---

## A

### ADC (Analog-to-Digital Converter)
Convertisseur analogique-numérique. Circuit qui transforme un signal analogique continu (ex: tension 0-3.3V) en valeur numérique discrète. Le Raspberry Pi n'a pas d'ADC intégré, on utilise des puces externes comme le MCP3008.

### API (Application Programming Interface)
Interface de programmation. Ensemble de règles et protocoles permettant à des applications de communiquer entre elles. Exemple : une API REST permet de contrôler le Pi via HTTP.

### ARM
Architecture de processeur utilisée par le Raspberry Pi. Conçue pour être économe en énergie, elle équipe aussi les smartphones et tablettes.

### Apt (Advanced Package Tool)
Gestionnaire de paquets de Debian/Raspberry Pi OS. Commandes : `apt update`, `apt install`, `apt upgrade`.

---

## B

### Bash
Bourne Again Shell. Interpréteur de commandes par défaut sur Linux. Permet d'exécuter des commandes et d'écrire des scripts.

### BCM (Broadcom)
Numérotation des pins GPIO selon le processeur Broadcom. Alternative à la numérotation BOARD (physique). BCM17 = pin physique 11.

### Bit
Plus petite unité d'information (0 ou 1). 8 bits = 1 octet (byte).

### Bootloader
Programme qui s'exécute au démarrage et charge le système d'exploitation.

### Breadboard (Plaque d'essai)
Plaque permettant de créer des circuits électroniques sans soudure. Les trous sont connectés en lignes horizontales (rails) et colonnes verticales.

### Broker (MQTT)
Serveur central dans un réseau MQTT qui reçoit, filtre et distribue les messages entre les clients. Exemple : Mosquitto.

---

## C

### Capacitor (Condensateur)
Composant électronique qui stocke l'énergie électrique. Utilisé pour filtrer le bruit, lisser les alimentations.

### chmod
Commande Linux pour modifier les permissions d'un fichier. Exemple : `chmod +x script.sh` rend un script exécutable.

### Clock (Horloge)
Signal périodique qui synchronise les communications. En I2C/SPI, le maître génère l'horloge (SCL/SCLK).

### CMOS
Complementary Metal-Oxide-Semiconductor. Technologie de fabrication des circuits intégrés, utilisée dans les capteurs de caméra.

### Cron
Planificateur de tâches Linux. Permet d'exécuter des commandes à intervalles réguliers. Configuration via `crontab -e`.

### Current (Courant)
Flux d'électrons mesuré en Ampères (A). Le GPIO du Pi fournit max ~16mA par pin, 50mA total.

---

## D

### Daemon
Programme qui s'exécute en arrière-plan. Exemple : `sshd` (serveur SSH), `mosquitto` (broker MQTT).

### Datasheet
Document technique détaillant les caractéristiques d'un composant électronique. Indispensable pour le câblage correct.

### Debian
Distribution Linux sur laquelle est basé Raspberry Pi OS.

### DHCP (Dynamic Host Configuration Protocol)
Protocole qui attribue automatiquement des adresses IP aux appareils sur un réseau.

### DHT22
Capteur numérique de température et humidité. Communication sur un fil (protocole propriétaire). Précision : ±0.5°C, ±2% HR.

### Digital (Numérique)
Signal à deux états : HIGH (3.3V) ou LOW (0V). Opposé à analogique (valeur continue).

### Duty Cycle (Rapport cyclique)
En PWM, pourcentage du temps où le signal est HIGH. 50% = moitié HIGH, moitié LOW.

---

## E

### Edge Detection (Détection de front)
Détection du changement d'état d'un signal : front montant (LOW→HIGH) ou descendant (HIGH→LOW).

### EEPROM
Electrically Erasable Programmable Read-Only Memory. Mémoire non volatile reprogrammable. Utilisée pour stocker des configurations.

### Ethernet
Standard de communication réseau filaire. Le Pi dispose d'un port RJ45 (sauf Pi Zero).

### Event-driven (Événementiel)
Programmation réagissant à des événements (bouton pressé, donnée reçue) plutôt qu'en boucle continue.

---

## F

### Flask
Framework Python léger pour créer des applications web et APIs.

### Float (Flottant)
1. Type de donnée : nombre à virgule flottante (3.14)
2. État d'une pin GPIO non connectée, qui "flotte" entre HIGH et LOW (à éviter).

### Frequency (Fréquence)
Nombre de cycles par seconde, mesuré en Hertz (Hz). PWM typique : 50-1000 Hz.

### Full-duplex
Communication bidirectionnelle simultanée. SPI est full-duplex (MOSI et MISO en parallèle).

---

## G

### GND (Ground / Masse)
Référence de potentiel 0V. Tous les composants doivent partager une masse commune.

### GPIO (General Purpose Input/Output)
Broches d'entrée/sortie à usage général. Le Pi en possède 26 (sur 40 pins au total).

### gpiozero
Bibliothèque Python simplifiant le contrôle du GPIO. Plus intuitive que RPi.GPIO.

### GUI (Graphical User Interface)
Interface graphique utilisateur (avec fenêtres, boutons). Opposé à CLI (ligne de commande).

---

## H

### Half-duplex
Communication bidirectionnelle alternée (un sens à la fois). I2C est half-duplex.

### HAT (Hardware Attached on Top)
Extension standardisée qui se branche directement sur le GPIO du Pi. Contient une EEPROM d'identification.

### HC-SR04
Capteur ultrasonique de distance. Mesure 2cm à 400cm via écho sonore.

### Headless
Configuration sans écran/clavier connectés. Le Pi est contrôlé à distance (SSH/VNC).

### Hertz (Hz)
Unité de fréquence. 1 Hz = 1 cycle par seconde. 1 kHz = 1000 Hz.

### HTTP(S)
Hypertext Transfer Protocol (Secure). Protocole web pour transférer pages et données. Port 80 (HTTP) ou 443 (HTTPS).

---

## I

### I2C (Inter-Integrated Circuit)
Bus de communication série à 2 fils (SDA données, SCL horloge). Permet de connecter plusieurs périphériques avec leurs adresses uniques.

### IDE (Integrated Development Environment)
Environnement de développement intégré. Exemples : Thonny, VS Code.

### Impedance (Impédance)
Résistance au courant alternatif, mesurée en Ohms. Important pour l'adaptation des signaux.

### Interrupt (Interruption)
Signal qui interrompt l'exécution normale pour traiter un événement urgent. Utilisé pour les boutons, capteurs.

### IoT (Internet of Things)
Internet des Objets. Connexion d'objets physiques à Internet pour les surveiller/contrôler.

### IP Address (Adresse IP)
Identifiant numérique d'un appareil sur un réseau. IPv4 : 192.168.1.100

---

## J

### JSON (JavaScript Object Notation)
Format léger d'échange de données. Structure clé-valeur lisible. Standard pour les APIs REST.

### Jumper Wire (Fil de liaison)
Câble avec connecteurs pour relier les composants sur breadboard. Mâle-Mâle, Mâle-Femelle, Femelle-Femelle.

---

## K

### Kernel
Noyau du système d'exploitation Linux. Gère le matériel, la mémoire, les processus.

### kHz (Kilohertz)
1000 Hertz. Fréquence courante pour le PWM.

---

## L

### L298N
Module driver de moteurs DC. Contrôle 2 moteurs avec pont en H. Supporte jusqu'à 2A par canal.

### Latency (Latence)
Délai entre une action et sa réponse. Critique pour les applications temps réel.

### LCD (Liquid Crystal Display)
Écran à cristaux liquides. Le 16x2 (16 caractères, 2 lignes) est courant avec le Pi.

### LED (Light Emitting Diode)
Diode électroluminescente. Composant de base, nécessite une résistance de limitation.

### libcamera
Pile logicielle moderne pour les caméras Raspberry Pi. Remplace raspistill/raspivid.

### Linux
Système d'exploitation open source. Raspberry Pi OS est basé sur Debian Linux.

### Logic Level (Niveau logique)
Tension représentant HIGH ou LOW. Pi : 3.3V logic. Arduino : 5V logic (attention à la compatibilité!).

---

## M

### Master/Slave (Maître/Esclave)
Architecture où un appareil (maître) contrôle la communication avec d'autres (esclaves). Utilisé en I2C, SPI.

### MCP3008
ADC 10 bits à 8 canaux. Interface SPI. Convertit des signaux analogiques pour le Pi.

### Microcontroller (Microcontrôleur)
Puce intégrant processeur, mémoire et périphériques. Arduino = microcontrôleur. Pi = micro-ordinateur.

### MISO (Master In Slave Out)
Ligne SPI : données de l'esclave vers le maître.

### MOSI (Master Out Slave In)
Ligne SPI : données du maître vers l'esclave.

### MQTT (Message Queuing Telemetry Transport)
Protocole de messagerie léger pour l'IoT. Fonctionne en publish/subscribe via un broker.

---

## N

### NAT (Network Address Translation)
Technique de routage permettant à plusieurs appareils de partager une adresse IP publique.

### NPN/PNP
Types de transistors bipolaires. NPN : courant entre collecteur et émetteur quand la base est HIGH.

### Node-RED
Outil de programmation visuelle pour l'IoT. Interface par blocs (nœuds) connectés.

---

## O

### Octet (Byte)
8 bits. Unité de base pour mesurer les données. 1 Ko = 1024 octets.

### Ohm (Ω)
Unité de résistance électrique. Loi d'Ohm : V = R × I

### OLED
Organic LED. Technologie d'écran où chaque pixel émet sa propre lumière. Contraste excellent.

### Open Source
Logiciel dont le code source est accessible et modifiable. Linux, Python, gpiozero sont open source.

### OpenCV
Bibliothèque de vision par ordinateur. Traitement d'images, détection d'objets, reconnaissance faciale.

---

## P

### Package (Paquet)
Logiciel distribué via apt. `apt install python3-flask` installe le paquet Flask.

### PCB (Printed Circuit Board)
Circuit imprimé. Plaque avec pistes conductrices pour monter des composants électroniques.

### Picamera2
Bibliothèque Python moderne pour contrôler la caméra Pi. Successeur de picamera.

### PID (Process ID)
Identifiant unique d'un processus Linux. Utilisé pour surveiller/arrêter des processus.

### PIR (Passive Infrared)
Capteur de mouvement détectant les variations de chaleur infrarouge. HC-SR501 est le plus courant.

### Pixel
Plus petit élément d'une image numérique.

### PoE (Power over Ethernet)
Alimentation via câble Ethernet. Nécessite un HAT PoE pour le Pi.

### Port
1. Connecteur physique (port USB, port Ethernet)
2. Numéro logique pour les connexions réseau (SSH=22, HTTP=80)

### Protocol (Protocole)
Ensemble de règles de communication. I2C, SPI, MQTT sont des protocoles.

### Pull-up / Pull-down
Résistance qui fixe l'état par défaut d'une entrée GPIO. Pull-up → HIGH, Pull-down → LOW quand non connecté.

### PWM (Pulse Width Modulation)
Modulation de largeur d'impulsion. Technique pour simuler un signal analogique en variant le rapport cyclique.

### Python
Langage de programmation principal pour le Raspberry Pi. Simple, polyvalent, nombreuses bibliothèques.

---

## Q

### QoS (Quality of Service)
En MQTT, niveau de garantie de livraison : 0 (au plus une fois), 1 (au moins une fois), 2 (exactement une fois).

---

## R

### RAM (Random Access Memory)
Mémoire vive volatile. Le Pi 4 a 1, 2, 4 ou 8 Go de RAM.

### Raspberry Pi OS
Système d'exploitation officiel du Pi (anciennement Raspbian). Basé sur Debian.

### RC (Resistor-Capacitor)
Circuit combinant résistance et condensateur. Utilisé pour filtrer les signaux.

### Relay (Relais)
Interrupteur électromécanique contrôlé électriquement. Permet au Pi de commander des charges haute tension.

### Repository (Dépôt)
Source de paquets logiciels pour apt. Aussi : dépôt de code (GitHub).

### REST (Representational State Transfer)
Architecture pour les APIs web. Utilise HTTP avec GET, POST, PUT, DELETE.

### RFID (Radio Frequency Identification)
Identification par radio-fréquence. Lecture de badges/cartes sans contact. Le RC522 opère à 13.56 MHz.

### Root
Utilisateur administrateur Linux avec tous les privilèges. `sudo` = exécuter en root.

### RPi.GPIO
Bibliothèque Python originale pour le GPIO. Plus bas niveau que gpiozero.

### Rx/Tx
Receive/Transmit. Lignes de communication série (UART).

---

## S

### SCLK (Serial Clock)
Signal d'horloge en SPI, généré par le maître.

### SCL (Serial Clock Line)
Signal d'horloge en I2C.

### SDA (Serial Data Line)
Ligne de données en I2C.

### SD Card (Carte SD)
Carte mémoire contenant le système d'exploitation du Pi.

### Serial (Série)
Communication envoyant les bits un par un. I2C, SPI, UART sont des protocoles série.

### Servo
Moteur avec contrôle précis de position angulaire. Contrôlé par PWM (typiquement 50 Hz, 1-2 ms pulse).

### Shell
Interface en ligne de commande. Bash est le shell par défaut sur Pi.

### SoC (System on Chip)
Puce intégrant processeur, GPU, mémoire et périphériques. Le BCM2711 est le SoC du Pi 4.

### SPI (Serial Peripheral Interface)
Bus série synchrone à 4 fils (MOSI, MISO, SCLK, CS). Plus rapide que I2C.

### SSH (Secure Shell)
Protocole de connexion distante sécurisée. `ssh pi@192.168.1.100`

### Sudo
"Superuser do". Exécute une commande avec les privilèges administrateur.

### systemd
Système d'initialisation Linux moderne. Gère les services au démarrage.

---

## T

### Terminal
Application pour entrer des commandes Linux. Interface en ligne de commande (CLI).

### Transistor
Composant semi-conducteur servant d'interrupteur ou d'amplificateur. Utilisé pour contrôler des charges depuis le GPIO.

### TTL (Transistor-Transistor Logic)
Standard de niveaux logiques. TTL 3.3V : LOW < 0.8V, HIGH > 2.0V.

---

## U

### UART (Universal Asynchronous Receiver-Transmitter)
Communication série asynchrone. 2 fils : Tx, Rx. Débits courants : 9600, 115200 baud.

### Ubuntu
Distribution Linux populaire, disponible pour Raspberry Pi.

### USB (Universal Serial Bus)
Standard de connexion pour périphériques. Le Pi 4 a des ports USB 2.0 et 3.0.

---

## V

### VCC
Tension d'alimentation positive (Voltage Common Collector). Souvent 3.3V ou 5V.

### Virtual Environment (Environnement virtuel)
Environnement Python isolé avec ses propres packages. Créé avec `python -m venv`.

### VNC (Virtual Network Computing)
Protocole de contrôle à distance avec interface graphique.

### Volatile
Mémoire perdant son contenu quand l'alimentation est coupée. La RAM est volatile.

### Voltage (Tension)
Différence de potentiel électrique, mesurée en Volts (V). Le GPIO du Pi fonctionne en 3.3V.

### Voltage Divider (Diviseur de tension)
Circuit avec deux résistances pour réduire une tension. Utilisé pour adapter 5V → 3.3V.

---

## W

### WebSocket
Protocole de communication bidirectionnelle en temps réel sur le web.

### Wi-Fi
Connexion réseau sans fil. Le Pi 3/4/5 a un Wi-Fi intégré.

### Wiring
Câblage électrique d'un circuit.

---

## X

### X11
Système de fenêtrage traditionnel sur Linux.

---

## Y

### YAML
Format de fichier pour les configurations. Utilisé par Home Assistant, Docker, etc.

---

## Z

### Zero (Pi Zero)
Modèle miniature et économique du Raspberry Pi. Moins puissant mais très compact.

---

## Tableaux de référence rapide

### Préfixes d'unités
| Préfixe | Symbole | Facteur |
|---------|---------|---------|
| Nano | n | 10⁻⁹ |
| Micro | µ | 10⁻⁶ |
| Milli | m | 10⁻³ |
| Kilo | k | 10³ |
| Méga | M | 10⁶ |
| Giga | G | 10⁹ |

### Unités électriques
| Grandeur | Unité | Symbole | Formule |
|----------|-------|---------|---------|
| Tension | Volt | V | V = R × I |
| Courant | Ampère | A | I = V / R |
| Résistance | Ohm | Ω | R = V / I |
| Puissance | Watt | W | P = V × I |

### Ports réseau courants
| Service | Port |
|---------|------|
| SSH | 22 |
| HTTP | 80 |
| HTTPS | 443 |
| MQTT | 1883 |
| VNC | 5900 |
| Flask (dev) | 5000 |

### Broches I2C/SPI/UART par défaut
| Protocole | Broche | GPIO |
|-----------|--------|------|
| I2C SDA | Pin 3 | GPIO 2 |
| I2C SCL | Pin 5 | GPIO 3 |
| SPI MOSI | Pin 19 | GPIO 10 |
| SPI MISO | Pin 21 | GPIO 9 |
| SPI SCLK | Pin 23 | GPIO 11 |
| SPI CE0 | Pin 24 | GPIO 8 |
| UART Tx | Pin 8 | GPIO 14 |
| UART Rx | Pin 10 | GPIO 15 |

---

*Dernière mise à jour : Mars 2026*
