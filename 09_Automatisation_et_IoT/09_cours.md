# Module 9 : Automatisation et IoT

## Table des matières

1. [Introduction à l'IoT](#1-introduction-à-liot)
2. [Architectures IoT](#2-architectures-iot)
3. [Home Assistant](#3-home-assistant)
4. [Node-RED](#4-node-red)
5. [Automatisation avec Python](#5-automatisation-avec-python)
6. [Intégration cloud](#6-intégration-cloud)
7. [Notifications et alertes](#7-notifications-et-alertes)
8. [Commande vocale](#8-commande-vocale)
9. [Systèmes domotiques](#9-systèmes-domotiques)
10. [Sécurité IoT](#10-sécurité-iot)
11. [Projets pratiques](#11-projets-pratiques)
12. [Exercices](#12-exercices)

---

## 1. Introduction à l'IoT

### Qu'est-ce que l'IoT ?

**IoT** (Internet of Things / Internet des Objets) désigne l'interconnexion d'objets physiques via Internet pour collecter et échanger des données.

```
┌─────────────────────────────────────────────────────────────┐
│                        CLOUD                                 │
│  ┌─────────┐  ┌─────────────┐  ┌──────────────┐            │
│  │ Stockage│  │ Traitement  │  │ Visualisation│            │
│  │ données │  │ & Analytics │  │  Dashboard   │            │
│  └────┬────┘  └──────┬──────┘  └──────┬───────┘            │
└───────┼──────────────┼────────────────┼─────────────────────┘
        │              │                │
        └──────────────┴────────────────┘
                       │
                   INTERNET
                       │
        ┌──────────────┴────────────────┐
        │         PASSERELLE            │
        │      (Raspberry Pi)           │
        └──────────────┬────────────────┘
                       │
     ┌─────────────────┼─────────────────┐
     │                 │                 │
┌────┴────┐      ┌────┴────┐      ┌────┴────┐
│ Capteur │      │ Capteur │      │Actionneur│
│  Temp   │      │  Mouv.  │      │  Relais │
└─────────┘      └─────────┘      └─────────┘
```

### Applications IoT

| Domaine | Exemples |
|---------|----------|
| **Maison connectée** | Thermostat, éclairage, sécurité |
| **Santé** | Monitoring cardiaque, suivi activité |
| **Agriculture** | Irrigation automatique, météo |
| **Industrie** | Maintenance prédictive, inventaire |
| **Ville intelligente** | Parking, éclairage public, déchets |

### Protocoles IoT courants

| Protocole | Usage | Caractéristiques |
|-----------|-------|------------------|
| **MQTT** | Messagerie légère | Pub/Sub, QoS, léger |
| **HTTP/REST** | API web | Standard, lourd |
| **CoAP** | IoT contraint | Comme HTTP mais UDP |
| **WebSocket** | Temps réel | Bidirectionnel |
| **Zigbee** | Mesh domotique | Basse conso, mesh |
| **Z-Wave** | Domotique | Propriétaire, fiable |
| **LoRa** | Longue portée | Km de portée, bas débit |

---

## 2. Architectures IoT

### Architecture Edge (locale)

```python
#!/usr/bin/env python3
"""
edge_computing.py - Traitement local des données
"""

import time
from collections import deque
from statistics import mean, stdev
import adafruit_dht
import board

# Capteur
dht = adafruit_dht.DHT22(board.D4)

# Buffer local pour analyse
buffer_temp = deque(maxlen=60)  # 1 heure si 1 mesure/min
SEUIL_ALERTE = 30.0

def analyser_localement():
    """Analyse les données localement avant envoi"""
    if len(buffer_temp) < 10:
        return None

    temp_moy = mean(buffer_temp)
    temp_std = stdev(buffer_temp)
    temp_max = max(buffer_temp)
    temp_min = min(buffer_temp)

    # Détection d'anomalie locale
    derniere = buffer_temp[-1]
    anomalie = abs(derniere - temp_moy) > 2 * temp_std

    return {
        'moyenne': round(temp_moy, 1),
        'ecart_type': round(temp_std, 2),
        'min': temp_min,
        'max': temp_max,
        'anomalie': anomalie
    }

while True:
    try:
        temp = dht.temperature

        if temp:
            buffer_temp.append(temp)
            analyse = analyser_localement()

            if analyse:
                print(f"Temp: {temp}°C | Analyse: {analyse}")

                # N'envoyer au cloud que si anomalie ou périodiquement
                if analyse['anomalie']:
                    print("⚠️ Anomalie détectée - Envoi au cloud")
                    # envoyer_cloud(analyse)

    except RuntimeError:
        pass

    time.sleep(60)
```

### Architecture Fog (intermédiaire)

```
┌──────────────────────────────────────────────┐
│                    CLOUD                      │
│         Stockage long terme & ML              │
└─────────────────────┬────────────────────────┘
                      │
┌─────────────────────┼────────────────────────┐
│                 FOG LAYER                     │
│     ┌───────────────┼───────────────┐        │
│     │         Raspberry Pi          │        │
│     │   - Agrégation données        │        │
│     │   - Pré-traitement            │        │
│     │   - Décisions locales         │        │
│     │   - Cache                     │        │
│     └───────────────┬───────────────┘        │
└─────────────────────┼────────────────────────┘
                      │
    ┌─────────────────┼─────────────────┐
    │                 │                 │
┌───┴───┐        ┌───┴───┐        ┌───┴───┐
│ ESP32 │        │ Arduino│        │ Sensor│
└───────┘        └────────┘        └───────┘
```

---

## 3. Home Assistant

### Présentation

**Home Assistant** est une plateforme domotique open source qui centralise le contrôle de tous vos appareils connectés.

### Installation

```bash
# Méthode Docker (recommandée)
sudo apt update
sudo apt install docker.io docker-compose

# Créer le dossier
mkdir ~/homeassistant
cd ~/homeassistant

# docker-compose.yml
cat > docker-compose.yml << 'EOF'
version: '3'
services:
  homeassistant:
    container_name: homeassistant
    image: ghcr.io/home-assistant/home-assistant:stable
    volumes:
      - ./config:/config
      - /etc/localtime:/etc/localtime:ro
    restart: unless-stopped
    privileged: true
    network_mode: host
EOF

# Démarrer
docker-compose up -d

# Accéder via http://raspberrypi.local:8123
```

### Intégration MQTT

```yaml
# configuration.yaml
mqtt:
  broker: localhost
  port: 1883

sensor:
  - platform: mqtt
    name: "Température Salon"
    state_topic: "maison/salon/temperature"
    unit_of_measurement: "°C"

  - platform: mqtt
    name: "Humidité Salon"
    state_topic: "maison/salon/humidite"
    unit_of_measurement: "%"

switch:
  - platform: mqtt
    name: "Lampe Salon"
    command_topic: "maison/salon/lampe/set"
    state_topic: "maison/salon/lampe/state"
```

### Automatisations

```yaml
# automations.yaml
- alias: "Allumer lumière au crépuscule"
  trigger:
    platform: sun
    event: sunset
  action:
    service: switch.turn_on
    target:
      entity_id: switch.lampe_salon

- alias: "Alerte température élevée"
  trigger:
    platform: numeric_state
    entity_id: sensor.temperature_salon
    above: 28
  action:
    - service: notify.mobile_app
      data:
        title: "Alerte Température"
        message: "La température dépasse 28°C !"
```

### Publier vers Home Assistant depuis Python

```python
#!/usr/bin/env python3
"""
ha_integration.py - Envoyer données vers Home Assistant
"""

import paho.mqtt.client as mqtt
import adafruit_dht
import board
import time
import json

# Configuration
BROKER = "localhost"
dht = adafruit_dht.DHT22(board.D4)

client = mqtt.Client()
client.connect(BROKER)

while True:
    try:
        temp = dht.temperature
        hum = dht.humidity

        if temp and hum:
            # Publier pour Home Assistant
            client.publish("maison/salon/temperature", round(temp, 1))
            client.publish("maison/salon/humidite", round(hum, 1))

            # Attributs JSON pour plus de détails
            client.publish("maison/salon/capteur_json",
                          json.dumps({
                              'temperature': round(temp, 1),
                              'humidite': round(hum, 1),
                              'batterie': 100
                          }))

    except RuntimeError:
        pass

    time.sleep(30)
```

---

## 4. Node-RED

### Présentation

**Node-RED** est un outil de programmation visuelle basé sur des flux, idéal pour l'IoT.

### Installation

```bash
# Script d'installation officiel
bash <(curl -sL https://raw.githubusercontent.com/node-red/linux-installers/master/deb/update-nodejs-and-nodered)

# Démarrer au boot
sudo systemctl enable nodered.service

# Démarrer
sudo systemctl start nodered

# Accéder via http://raspberrypi.local:1880
```

### Nœuds utiles à installer

Dans Node-RED (Menu → Manage Palette → Install) :
- `node-red-dashboard` : Interface graphique
- `node-red-node-pi-gpio` : Contrôle GPIO
- `node-red-contrib-dht-sensor` : Capteur DHT

### Exemple de flux JSON

```json
[
    {
        "id": "dhtsensor",
        "type": "rpi-dht22",
        "name": "DHT22",
        "topic": "capteur/dht22",
        "dht": 22,
        "pintype": "0",
        "pin": "4",
        "x": 150,
        "y": 100,
        "wires": [["traitement"]]
    },
    {
        "id": "traitement",
        "type": "function",
        "name": "Traitement",
        "func": "msg.payload = {\n    temperature: msg.payload,\n    humidite: msg.humidity\n};\nreturn msg;",
        "x": 350,
        "y": 100,
        "wires": [["debug", "mqtt"]]
    },
    {
        "id": "mqtt",
        "type": "mqtt out",
        "name": "MQTT",
        "topic": "maison/capteurs",
        "broker": "localhost",
        "x": 550,
        "y": 100,
        "wires": []
    }
]
```

### Fonction personnalisée

```javascript
// Nœud Function dans Node-RED
// Calcul de moyenne mobile

// Initialiser le contexte
var buffer = context.get('buffer') || [];
var temp = msg.payload.temperature;

// Ajouter la nouvelle valeur
buffer.push(temp);

// Garder les 10 dernières valeurs
if (buffer.length > 10) {
    buffer.shift();
}

// Calculer la moyenne
var moyenne = buffer.reduce((a, b) => a + b, 0) / buffer.length;

// Sauvegarder le contexte
context.set('buffer', buffer);

// Créer le message de sortie
msg.payload = {
    temperature: temp,
    moyenne: Math.round(moyenne * 10) / 10,
    echantillons: buffer.length
};

return msg;
```

### Dashboard Node-RED

```json
[
    {
        "id": "gauge_temp",
        "type": "ui_gauge",
        "name": "Température",
        "group": "Salon",
        "order": 1,
        "width": 4,
        "height": 4,
        "gtype": "gage",
        "title": "Température",
        "label": "°C",
        "format": "{{value}}",
        "min": 0,
        "max": 50,
        "x": 550,
        "y": 200,
        "wires": []
    },
    {
        "id": "chart_temp",
        "type": "ui_chart",
        "name": "Historique",
        "group": "Salon",
        "order": 2,
        "width": 8,
        "height": 4,
        "label": "Température",
        "chartType": "line",
        "legend": "false",
        "xformat": "HH:mm",
        "interpolate": "linear",
        "x": 550,
        "y": 250,
        "wires": []
    }
]
```

---

## 5. Automatisation avec Python

### Système de règles

```python
#!/usr/bin/env python3
"""
moteur_regles.py - Système d'automatisation basé sur des règles
"""

from datetime import datetime, time
from gpiozero import LED, Button, MotionSensor
import adafruit_dht
import board
import json

# GPIO
led_salon = LED(17)
led_chambre = LED(27)
pir = MotionSensor(22)
dht = adafruit_dht.DHT22(board.D4)

# État du système
etat = {
    'mode': 'auto',  # auto, manuel, absent
    'temperature': 0,
    'humidite': 0,
    'mouvement': False
}

# Règles d'automatisation
regles = [
    {
        'nom': 'Lumière matin',
        'condition': lambda: (
            time(6, 0) <= datetime.now().time() <= time(8, 0) and
            etat['mouvement']
        ),
        'action': lambda: led_salon.on(),
        'contre_action': lambda: None
    },
    {
        'nom': 'Lumière soir auto',
        'condition': lambda: (
            time(18, 0) <= datetime.now().time() <= time(23, 0) and
            etat['mouvement']
        ),
        'action': lambda: [led_salon.on(), led_chambre.on()],
        'contre_action': lambda: None
    },
    {
        'nom': 'Extinction nuit',
        'condition': lambda: (
            datetime.now().time() >= time(23, 30) or
            datetime.now().time() <= time(5, 0)
        ),
        'action': lambda: [led_salon.off(), led_chambre.off()],
        'contre_action': lambda: None
    },
    {
        'nom': 'Alerte chaleur',
        'condition': lambda: etat['temperature'] > 28,
        'action': lambda: print("⚠️ ALERTE: Température élevée!"),
        'contre_action': lambda: None
    }
]

def mettre_a_jour_capteurs():
    """Met à jour les valeurs des capteurs"""
    global etat

    try:
        etat['temperature'] = dht.temperature or etat['temperature']
        etat['humidite'] = dht.humidity or etat['humidite']
    except:
        pass

    etat['mouvement'] = pir.motion_detected

def evaluer_regles():
    """Évalue et exécute les règles"""
    if etat['mode'] != 'auto':
        return

    for regle in regles:
        try:
            if regle['condition']():
                print(f"Règle activée: {regle['nom']}")
                regle['action']()
            else:
                regle['contre_action']()
        except Exception as e:
            print(f"Erreur règle {regle['nom']}: {e}")

def boucle_principale():
    """Boucle principale d'automatisation"""
    import time as t

    print("Système d'automatisation démarré")

    while True:
        mettre_a_jour_capteurs()
        evaluer_regles()

        print(f"État: T={etat['temperature']}°C, H={etat['humidite']}%, "
              f"Mouvement={etat['mouvement']}")

        t.sleep(5)

if __name__ == '__main__':
    boucle_principale()
```

### Planificateur de tâches

```python
#!/usr/bin/env python3
"""
planificateur.py - Planification de tâches automatiques
"""

import schedule
import time
from datetime import datetime
from gpiozero import LED

led = LED(17)

def arrosage():
    """Tâche d'arrosage"""
    print(f"[{datetime.now()}] Début arrosage...")
    # Activer la pompe/vanne
    led.on()
    time.sleep(300)  # 5 minutes
    led.off()
    print(f"[{datetime.now()}] Fin arrosage")

def rapport_quotidien():
    """Génère un rapport quotidien"""
    print(f"[{datetime.now()}] Génération rapport...")
    # Collecter les données, générer le rapport
    # envoyer_email(rapport)

def verification_systeme():
    """Vérifie l'état du système"""
    print(f"[{datetime.now()}] Vérification système...")
    # Vérifier capteurs, connexions, etc.

# Planification
schedule.every().day.at("07:00").do(arrosage)
schedule.every().day.at("19:00").do(arrosage)
schedule.every().day.at("08:00").do(rapport_quotidien)
schedule.every(30).minutes.do(verification_systeme)

print("Planificateur démarré")
print("Tâches planifiées:")
for job in schedule.get_jobs():
    print(f"  - {job}")

while True:
    schedule.run_pending()
    time.sleep(1)
```

### Machine à états

```python
#!/usr/bin/env python3
"""
machine_etats.py - Automatisation par machine à états
"""

from enum import Enum, auto
from gpiozero import LED, Button, MotionSensor
import time

class Etat(Enum):
    VEILLE = auto()
    ACTIF = auto()
    ALERTE = auto()
    ABSENT = auto()

class MachineEtats:
    def __init__(self):
        self.etat = Etat.VEILLE
        self.led_statut = LED(17)
        self.led_alerte = LED(27)
        self.pir = MotionSensor(22)
        self.bouton = Button(18)

        # Callbacks
        self.pir.when_motion = self.on_mouvement
        self.bouton.when_pressed = self.on_bouton

    def transition(self, nouvel_etat):
        """Effectue une transition d'état"""
        if self.etat != nouvel_etat:
            print(f"Transition: {self.etat.name} → {nouvel_etat.name}")
            self.quitter_etat(self.etat)
            self.etat = nouvel_etat
            self.entrer_etat(nouvel_etat)

    def entrer_etat(self, etat):
        """Actions à l'entrée d'un état"""
        if etat == Etat.VEILLE:
            self.led_statut.off()
            self.led_alerte.off()
        elif etat == Etat.ACTIF:
            self.led_statut.on()
        elif etat == Etat.ALERTE:
            self.led_alerte.blink()
        elif etat == Etat.ABSENT:
            self.led_statut.blink(on_time=0.5, off_time=2)

    def quitter_etat(self, etat):
        """Actions à la sortie d'un état"""
        pass

    def on_mouvement(self):
        """Callback détection mouvement"""
        if self.etat == Etat.ABSENT:
            self.transition(Etat.ALERTE)
        elif self.etat == Etat.VEILLE:
            self.transition(Etat.ACTIF)

    def on_bouton(self):
        """Callback appui bouton"""
        if self.etat == Etat.ALERTE:
            self.transition(Etat.ACTIF)
        elif self.etat == Etat.ACTIF:
            self.transition(Etat.ABSENT)
        elif self.etat == Etat.ABSENT:
            self.transition(Etat.VEILLE)

    def executer(self):
        """Boucle principale"""
        print("Machine à états démarrée")
        self.entrer_etat(self.etat)

        while True:
            # Logique spécifique à chaque état
            if self.etat == Etat.ACTIF:
                if not self.pir.motion_detected:
                    # Pas de mouvement depuis 5 minutes
                    time.sleep(300)
                    if not self.pir.motion_detected:
                        self.transition(Etat.VEILLE)

            time.sleep(0.1)

if __name__ == '__main__':
    machine = MachineEtats()
    machine.executer()
```

---

## 6. Intégration cloud

### AWS IoT Core

```python
#!/usr/bin/env python3
"""
aws_iot.py - Connexion à AWS IoT Core
"""

from AWSIoTPythonSDK.MQTTLib import AWSIoTMQTTClient
import json
import time

# Configuration
CLIENT_ID = "raspberry-pi-01"
ENDPOINT = "xxxxx.iot.eu-west-1.amazonaws.com"
CERT_PATH = "/home/pi/certs/"

# Créer le client
client = AWSIoTMQTTClient(CLIENT_ID)
client.configureEndpoint(ENDPOINT, 8883)
client.configureCredentials(
    f"{CERT_PATH}root-ca.pem",
    f"{CERT_PATH}private.pem.key",
    f"{CERT_PATH}certificate.pem.crt"
)

# Configuration connexion
client.configureAutoReconnectBackoffTime(1, 32, 20)
client.configureOfflinePublishQueueing(-1)
client.configureDrainingFrequency(2)
client.configureConnectDisconnectTimeout(10)
client.configureMQTTOperationTimeout(5)

# Connexion
client.connect()
print("Connecté à AWS IoT")

# Publier
def publier_donnees(temperature, humidite):
    payload = {
        'device_id': CLIENT_ID,
        'temperature': temperature,
        'humidite': humidite,
        'timestamp': int(time.time())
    }
    client.publish("capteurs/donnees", json.dumps(payload), 1)

# Exemple
publier_donnees(22.5, 45.0)
```

### ThingSpeak (gratuit)

```python
#!/usr/bin/env python3
"""
thingspeak.py - Envoi vers ThingSpeak
"""

import requests
import time
import adafruit_dht
import board

API_KEY = "VOTRE_API_KEY"
CHANNEL_URL = f"https://api.thingspeak.com/update?api_key={API_KEY}"

dht = adafruit_dht.DHT22(board.D4)

while True:
    try:
        temp = dht.temperature
        hum = dht.humidity

        if temp and hum:
            url = f"{CHANNEL_URL}&field1={temp}&field2={hum}"
            response = requests.get(url)

            if response.status_code == 200:
                print(f"Envoyé: T={temp}°C, H={hum}%")
            else:
                print(f"Erreur: {response.status_code}")

    except Exception as e:
        print(f"Erreur: {e}")

    time.sleep(60)  # ThingSpeak: 15s minimum entre envois
```

### InfluxDB + Grafana

```bash
# Installer InfluxDB
wget -qO- https://repos.influxdata.com/influxdb.key | sudo apt-key add -
echo "deb https://repos.influxdata.com/debian buster stable" | sudo tee /etc/apt/sources.list.d/influxdb.list
sudo apt update && sudo apt install influxdb
sudo systemctl enable influxdb && sudo systemctl start influxdb

# Installer Grafana
wget -q -O - https://packages.grafana.com/gpg.key | sudo apt-key add -
echo "deb https://packages.grafana.com/oss/deb stable main" | sudo tee /etc/apt/sources.list.d/grafana.list
sudo apt update && sudo apt install grafana
sudo systemctl enable grafana-server && sudo systemctl start grafana-server
```

```python
#!/usr/bin/env python3
"""
influxdb_client.py - Envoi vers InfluxDB
"""

from influxdb import InfluxDBClient
import adafruit_dht
import board
import time

# Connexion InfluxDB
client = InfluxDBClient(host='localhost', port=8086)
client.create_database('capteurs')
client.switch_database('capteurs')

dht = adafruit_dht.DHT22(board.D4)

while True:
    try:
        temp = dht.temperature
        hum = dht.humidity

        if temp and hum:
            data = [
                {
                    "measurement": "environnement",
                    "tags": {
                        "location": "salon",
                        "sensor": "dht22"
                    },
                    "fields": {
                        "temperature": float(temp),
                        "humidite": float(hum)
                    }
                }
            ]

            client.write_points(data)
            print(f"Enregistré: T={temp}°C, H={hum}%")

    except Exception as e:
        print(f"Erreur: {e}")

    time.sleep(30)
```

---

## 7. Notifications et alertes

### Email avec SMTP

```python
#!/usr/bin/env python3
"""
notification_email.py - Envoi d'emails d'alerte
"""

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.image import MIMEImage

# Configuration
SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 587
EMAIL = "votre_email@gmail.com"
PASSWORD = "votre_mot_de_passe_app"  # Mot de passe d'application Google
DESTINATAIRE = "destinataire@email.com"

def envoyer_email(sujet, message, image_path=None):
    """Envoie un email avec pièce jointe optionnelle"""

    msg = MIMEMultipart()
    msg['From'] = EMAIL
    msg['To'] = DESTINATAIRE
    msg['Subject'] = sujet

    msg.attach(MIMEText(message, 'plain'))

    # Joindre une image si fournie
    if image_path:
        with open(image_path, 'rb') as f:
            img = MIMEImage(f.read())
            img.add_header('Content-Disposition', 'attachment',
                          filename='alerte.jpg')
            msg.attach(img)

    try:
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(EMAIL, PASSWORD)
        server.send_message(msg)
        server.quit()
        print("Email envoyé !")
        return True
    except Exception as e:
        print(f"Erreur email: {e}")
        return False

# Utilisation
envoyer_email(
    "Alerte Raspberry Pi",
    "Mouvement détecté dans le salon !",
    "/home/pi/captures/alerte.jpg"
)
```

### Telegram Bot

```python
#!/usr/bin/env python3
"""
telegram_bot.py - Bot Telegram pour notifications et contrôle
"""

import telebot
from gpiozero import LED, CPUTemperature

# Configuration
TOKEN = "VOTRE_TOKEN_BOT"
CHAT_ID = "VOTRE_CHAT_ID"

bot = telebot.TeleBot(TOKEN)
led = LED(17)
cpu = CPUTemperature()

@bot.message_handler(commands=['start', 'help'])
def send_welcome(message):
    bot.reply_to(message, """
Commandes disponibles:
/status - État du système
/led_on - Allumer LED
/led_off - Éteindre LED
/photo - Capturer une photo
    """)

@bot.message_handler(commands=['status'])
def send_status(message):
    temp = cpu.temperature
    led_status = "ON" if led.is_lit else "OFF"
    bot.reply_to(message, f"CPU: {temp:.1f}°C\nLED: {led_status}")

@bot.message_handler(commands=['led_on'])
def led_on(message):
    led.on()
    bot.reply_to(message, "LED allumée !")

@bot.message_handler(commands=['led_off'])
def led_off(message):
    led.off()
    bot.reply_to(message, "LED éteinte !")

def envoyer_alerte(texte, photo_path=None):
    """Envoie une alerte au chat configuré"""
    if photo_path:
        with open(photo_path, 'rb') as photo:
            bot.send_photo(CHAT_ID, photo, caption=texte)
    else:
        bot.send_message(CHAT_ID, texte)

# Démarrer le bot
print("Bot Telegram démarré")
bot.polling()
```

### Pushover (notifications push)

```python
#!/usr/bin/env python3
"""
pushover_notif.py - Notifications push avec Pushover
"""

import requests

PUSHOVER_TOKEN = "votre_token_app"
PUSHOVER_USER = "votre_user_key"
PUSHOVER_URL = "https://api.pushover.net/1/messages.json"

def notification_push(titre, message, priorite=0, son="pushover"):
    """
    Envoie une notification push
    priorite: -2 (silencieux) à 2 (urgence)
    """
    data = {
        "token": PUSHOVER_TOKEN,
        "user": PUSHOVER_USER,
        "title": titre,
        "message": message,
        "priority": priorite,
        "sound": son
    }

    response = requests.post(PUSHOVER_URL, data=data)
    return response.status_code == 200

# Utilisation
notification_push(
    "Alerte Maison",
    "Température élevée détectée: 32°C",
    priorite=1,
    son="siren"
)
```

---

## 8. Commande vocale

### Google Assistant (via actions)

```python
#!/usr/bin/env python3
"""
assistant_webhook.py - Webhook pour Google Assistant
"""

from flask import Flask, request, jsonify
from gpiozero import LED

app = Flask(__name__)

leds = {
    'salon': LED(17),
    'chambre': LED(27),
    'cuisine': LED(22)
}

@app.route('/webhook', methods=['POST'])
def webhook():
    req = request.get_json()

    # Extraire l'intent et les paramètres
    intent = req.get('queryResult', {}).get('intent', {}).get('displayName')
    params = req.get('queryResult', {}).get('parameters', {})

    response_text = ""

    if intent == "AllumerLumiere":
        piece = params.get('piece', '').lower()
        if piece in leds:
            leds[piece].on()
            response_text = f"J'ai allumé la lumière du {piece}"
        else:
            response_text = f"Je ne connais pas la pièce {piece}"

    elif intent == "EteindreLumiere":
        piece = params.get('piece', '').lower()
        if piece in leds:
            leds[piece].off()
            response_text = f"J'ai éteint la lumière du {piece}"

    elif intent == "StatutMaison":
        statuts = [f"{p}: {'allumé' if l.is_lit else 'éteint'}"
                   for p, l in leds.items()]
        response_text = "Voici l'état des lumières: " + ", ".join(statuts)

    return jsonify({
        "fulfillmentText": response_text
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

### Reconnaissance vocale locale

```python
#!/usr/bin/env python3
"""
voix_locale.py - Reconnaissance vocale locale avec Vosk
"""

import json
from vosk import Model, KaldiRecognizer
import pyaudio
from gpiozero import LED

# Télécharger le modèle français depuis https://alphacephei.com/vosk/models
MODEL_PATH = "vosk-model-small-fr-0.22"

model = Model(MODEL_PATH)
rec = KaldiRecognizer(model, 16000)

led = LED(17)

# Commandes reconnues
COMMANDES = {
    'allume': lambda: led.on(),
    'éteins': lambda: led.off(),
    'lumière': lambda: led.toggle(),
}

# Configuration audio
p = pyaudio.PyAudio()
stream = p.open(
    format=pyaudio.paInt16,
    channels=1,
    rate=16000,
    input=True,
    frames_per_buffer=8000
)

print("Écoute en cours... Dites une commande.")

while True:
    data = stream.read(4000, exception_on_overflow=False)

    if rec.AcceptWaveform(data):
        result = json.loads(rec.Result())
        texte = result.get('text', '').lower()

        if texte:
            print(f"Reconnu: {texte}")

            for mot_cle, action in COMMANDES.items():
                if mot_cle in texte:
                    print(f"Commande: {mot_cle}")
                    action()
                    break
```

---

## 9. Systèmes domotiques

### Thermostat intelligent

```python
#!/usr/bin/env python3
"""
thermostat.py - Thermostat intelligent avec apprentissage
"""

from gpiozero import OutputDevice
import adafruit_dht
import board
import schedule
import json
import time
from datetime import datetime

# Configuration
RELAIS_CHAUFFAGE = OutputDevice(17, active_high=False)
dht = adafruit_dht.DHT22(board.D4)
FICHIER_CONFIG = "thermostat.json"

class Thermostat:
    def __init__(self):
        self.charger_config()
        self.temperature_actuelle = 20.0
        self.chauffage_actif = False

    def charger_config(self):
        try:
            with open(FICHIER_CONFIG, 'r') as f:
                self.config = json.load(f)
        except:
            self.config = {
                'temperature_cible': 20.0,
                'hysteresis': 0.5,
                'mode': 'auto',  # auto, manuel, absent
                'programmes': {
                    'semaine': {
                        '06:00': 20,
                        '08:00': 18,
                        '17:00': 20,
                        '22:00': 17
                    },
                    'weekend': {
                        '08:00': 20,
                        '23:00': 17
                    }
                }
            }
            self.sauvegarder_config()

    def sauvegarder_config(self):
        with open(FICHIER_CONFIG, 'w') as f:
            json.dump(self.config, f, indent=2)

    def obtenir_temperature_cible(self):
        """Retourne la température cible selon le programme"""
        if self.config['mode'] == 'manuel':
            return self.config['temperature_cible']
        elif self.config['mode'] == 'absent':
            return 15.0

        now = datetime.now()
        jour_type = 'weekend' if now.weekday() >= 5 else 'semaine'
        programme = self.config['programmes'][jour_type]

        heure_actuelle = now.strftime('%H:%M')
        temp_cible = 18.0  # Défaut

        for heure, temp in sorted(programme.items()):
            if heure <= heure_actuelle:
                temp_cible = temp
            else:
                break

        return temp_cible

    def lire_temperature(self):
        """Lit la température actuelle"""
        try:
            temp = dht.temperature
            if temp:
                self.temperature_actuelle = temp
        except:
            pass
        return self.temperature_actuelle

    def reguler(self):
        """Régule la température"""
        temp_actuelle = self.lire_temperature()
        temp_cible = self.obtenir_temperature_cible()
        hysteresis = self.config['hysteresis']

        if temp_actuelle < temp_cible - hysteresis:
            if not self.chauffage_actif:
                RELAIS_CHAUFFAGE.on()
                self.chauffage_actif = True
                print(f"Chauffage ON (T={temp_actuelle}°C, cible={temp_cible}°C)")

        elif temp_actuelle > temp_cible + hysteresis:
            if self.chauffage_actif:
                RELAIS_CHAUFFAGE.off()
                self.chauffage_actif = False
                print(f"Chauffage OFF (T={temp_actuelle}°C, cible={temp_cible}°C)")

    def set_mode(self, mode):
        """Change le mode de fonctionnement"""
        self.config['mode'] = mode
        self.sauvegarder_config()
        print(f"Mode changé: {mode}")

    def set_temperature(self, temp):
        """Définit la température cible manuelle"""
        self.config['temperature_cible'] = temp
        self.config['mode'] = 'manuel'
        self.sauvegarder_config()
        print(f"Température cible: {temp}°C")

# Boucle principale
thermostat = Thermostat()

schedule.every(30).seconds.do(thermostat.reguler)

print("Thermostat démarré")
while True:
    schedule.run_pending()
    time.sleep(1)
```

### Système d'arrosage automatique

```python
#!/usr/bin/env python3
"""
arrosage.py - Système d'arrosage intelligent
"""

from gpiozero import OutputDevice, MCP3008
import schedule
import time
from datetime import datetime
import json

# Configuration
POMPE = OutputDevice(17, active_high=False)
CAPTEUR_HUMIDITE = MCP3008(channel=0)  # Sol

SEUIL_SEC = 0.3  # En dessous = arrosage nécessaire
DUREE_ARROSAGE = 60  # Secondes

class SystemeArrosage:
    def __init__(self):
        self.historique = []
        self.dernier_arrosage = None

    def lire_humidite_sol(self):
        """Lit l'humidité du sol (0 = sec, 1 = humide)"""
        return CAPTEUR_HUMIDITE.value

    def arroser(self, duree=DUREE_ARROSAGE):
        """Active l'arrosage"""
        print(f"[{datetime.now()}] Arrosage pendant {duree}s...")
        POMPE.on()
        time.sleep(duree)
        POMPE.off()
        self.dernier_arrosage = datetime.now()
        self.historique.append({
            'date': str(self.dernier_arrosage),
            'duree': duree,
            'humidite_avant': self.lire_humidite_sol()
        })
        print(f"[{datetime.now()}] Arrosage terminé")

    def verifier_arrosage(self):
        """Vérifie si l'arrosage est nécessaire"""
        humidite = self.lire_humidite_sol()
        print(f"Humidité sol: {humidite:.2f}")

        if humidite < SEUIL_SEC:
            print("Sol sec, arrosage nécessaire")
            self.arroser()
        else:
            print("Humidité suffisante")

    def arrosage_programme(self):
        """Arrosage programmé (matin/soir)"""
        heure = datetime.now().hour

        # Pas d'arrosage en pleine chaleur
        if 11 <= heure <= 16:
            print("Heure chaude, arrosage reporté")
            return

        self.verifier_arrosage()

# Programme
systeme = SystemeArrosage()

# Vérification automatique
schedule.every(2).hours.do(systeme.verifier_arrosage)

# Arrosage programmé
schedule.every().day.at("07:00").do(systeme.arrosage_programme)
schedule.every().day.at("19:00").do(systeme.arrosage_programme)

print("Système d'arrosage démarré")
while True:
    schedule.run_pending()
    time.sleep(60)
```

---

## 10. Sécurité IoT

### Bonnes pratiques

```python
#!/usr/bin/env python3
"""
securite_iot.py - Exemples de bonnes pratiques de sécurité
"""

import hashlib
import secrets
import ssl
from cryptography.fernet import Fernet

# 1. Générer des tokens sécurisés
def generer_token():
    return secrets.token_urlsafe(32)

# 2. Hasher les mots de passe
def hasher_mot_de_passe(password, salt=None):
    if salt is None:
        salt = secrets.token_hex(16)
    hash_obj = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt.encode('utf-8'),
        100000
    )
    return salt + ':' + hash_obj.hex()

def verifier_mot_de_passe(password, hash_stocke):
    salt = hash_stocke.split(':')[0]
    return hasher_mot_de_passe(password, salt) == hash_stocke

# 3. Chiffrement des données
def generer_cle_chiffrement():
    return Fernet.generate_key()

def chiffrer_donnees(donnees, cle):
    f = Fernet(cle)
    return f.encrypt(donnees.encode())

def dechiffrer_donnees(donnees_chiffrees, cle):
    f = Fernet(cle)
    return f.decrypt(donnees_chiffrees).decode()

# 4. Validation des entrées
import re

def valider_ip(ip):
    pattern = r'^(\d{1,3}\.){3}\d{1,3}$'
    if re.match(pattern, ip):
        octets = [int(o) for o in ip.split('.')]
        return all(0 <= o <= 255 for o in octets)
    return False

def valider_commande(commande, commandes_autorisees):
    return commande in commandes_autorisees

# 5. Rate limiting
from collections import defaultdict
from time import time

class RateLimiter:
    def __init__(self, max_requetes, periode):
        self.max_requetes = max_requetes
        self.periode = periode
        self.requetes = defaultdict(list)

    def autoriser(self, client_id):
        maintenant = time()
        # Nettoyer les anciennes requêtes
        self.requetes[client_id] = [
            t for t in self.requetes[client_id]
            if maintenant - t < self.periode
        ]
        # Vérifier la limite
        if len(self.requetes[client_id]) < self.max_requetes:
            self.requetes[client_id].append(maintenant)
            return True
        return False

# Utilisation
limiter = RateLimiter(max_requetes=10, periode=60)

if limiter.autoriser("client_123"):
    print("Requête autorisée")
else:
    print("Trop de requêtes, veuillez patienter")
```

---

## 11. Projets pratiques

### Projet complet : Maison intelligente

```python
#!/usr/bin/env python3
"""
maison_intelligente.py - Système domotique complet
"""

from flask import Flask, render_template, jsonify, request
from flask_socketio import SocketIO
from gpiozero import LED, Button, MotionSensor, CPUTemperature
import adafruit_dht
import board
import paho.mqtt.client as mqtt
import threading
import time
import json
from datetime import datetime

app = Flask(__name__)
socketio = SocketIO(app)

# Configuration GPIO
DISPOSITIFS = {
    'salon': {
        'led': LED(17),
        'pir': MotionSensor(22)
    },
    'chambre': {
        'led': LED(27)
    },
    'cuisine': {
        'led': LED(23)
    }
}

cpu = CPUTemperature()
dht = adafruit_dht.DHT22(board.D4)

# État global
etat = {
    'lumieres': {},
    'capteurs': {},
    'mode': 'auto',
    'historique': []
}

# MQTT
mqtt_client = mqtt.Client()

def on_mqtt_message(client, userdata, msg):
    """Traite les messages MQTT entrants"""
    topic = msg.topic
    payload = msg.payload.decode()
    print(f"MQTT: {topic} = {payload}")

    # Traiter les commandes
    if topic.startswith("maison/commande/"):
        piece = topic.split('/')[-1]
        if piece in DISPOSITIFS and 'led' in DISPOSITIFS[piece]:
            if payload == 'on':
                DISPOSITIFS[piece]['led'].on()
            elif payload == 'off':
                DISPOSITIFS[piece]['led'].off()
            mettre_a_jour_etat()

mqtt_client.on_message = on_mqtt_message

def initialiser_mqtt():
    try:
        mqtt_client.connect("localhost", 1883)
        mqtt_client.subscribe("maison/commande/#")
        mqtt_client.loop_start()
    except Exception as e:
        print(f"Erreur MQTT: {e}")

def mettre_a_jour_etat():
    """Met à jour l'état global"""
    for nom, dispositif in DISPOSITIFS.items():
        if 'led' in dispositif:
            etat['lumieres'][nom] = dispositif['led'].is_lit

    try:
        etat['capteurs']['temperature'] = round(dht.temperature or 0, 1)
        etat['capteurs']['humidite'] = round(dht.humidity or 0, 1)
    except:
        pass

    etat['capteurs']['cpu'] = round(cpu.temperature, 1)
    etat['timestamp'] = datetime.now().isoformat()

    # Émettre via WebSocket
    socketio.emit('etat', etat)

    # Publier MQTT
    mqtt_client.publish("maison/etat", json.dumps(etat))

def thread_capteurs():
    """Thread de lecture des capteurs"""
    while True:
        mettre_a_jour_etat()
        time.sleep(5)

def thread_automatisation():
    """Thread d'automatisation"""
    while True:
        if etat['mode'] == 'auto':
            heure = datetime.now().hour

            # Allumer les lumières le soir
            if 18 <= heure <= 23:
                for piece in ['salon', 'chambre']:
                    if piece in DISPOSITIFS:
                        DISPOSITIFS[piece]['led'].on()
            # Éteindre la nuit
            elif 0 <= heure <= 6:
                for dispositif in DISPOSITIFS.values():
                    if 'led' in dispositif:
                        dispositif['led'].off()

        time.sleep(60)

# Routes Flask
@app.route('/')
def index():
    return render_template('domotique.html')

@app.route('/api/etat')
def api_etat():
    mettre_a_jour_etat()
    return jsonify(etat)

@app.route('/api/lumiere/<piece>', methods=['POST'])
def api_lumiere(piece):
    if piece in DISPOSITIFS and 'led' in DISPOSITIFS[piece]:
        action = request.json.get('action')
        led = DISPOSITIFS[piece]['led']

        if action == 'on':
            led.on()
        elif action == 'off':
            led.off()
        elif action == 'toggle':
            led.toggle()

        mettre_a_jour_etat()
        return jsonify({'status': 'ok'})

    return jsonify({'error': 'Pièce non trouvée'}), 404

@app.route('/api/mode', methods=['POST'])
def api_mode():
    mode = request.json.get('mode')
    if mode in ['auto', 'manuel', 'absent']:
        etat['mode'] = mode
        return jsonify({'status': 'ok', 'mode': mode})
    return jsonify({'error': 'Mode invalide'}), 400

# Démarrage
if __name__ == '__main__':
    initialiser_mqtt()

    threading.Thread(target=thread_capteurs, daemon=True).start()
    threading.Thread(target=thread_automatisation, daemon=True).start()

    print("Système domotique démarré")
    socketio.run(app, host='0.0.0.0', port=5000)
```

---

## 12. Exercices

### Exercice 1 : Système d'alerte multicapteurs

Créez un système qui surveille plusieurs capteurs et envoie des alertes par différents canaux (email, Telegram, push).

### Exercice 2 : Scénarios domotiques

Implémentez un système de scénarios ("Départ", "Retour", "Nuit") qui contrôle plusieurs appareils simultanément.

### Exercice 3 : Interface vocale complète

Créez un assistant vocal local capable de contrôler tous les appareils de la maison et de donner des informations sur les capteurs.

---

**Félicitations !** Vous maîtrisez maintenant l'automatisation et l'IoT avec le Raspberry Pi. Vous êtes capable de créer des systèmes domotiques complets, connectés et intelligents.

➡️ **Prochain module** : [Module 10 - Projets Avancés](../10_Projets_Avances/10_cours.md)
