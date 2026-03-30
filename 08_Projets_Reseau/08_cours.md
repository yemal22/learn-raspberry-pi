# Module 8 : Projets Réseau

## Table des matières

1. [Fondamentaux réseau](#1-fondamentaux-réseau)
2. [Configuration réseau avancée](#2-configuration-réseau-avancée)
3. [Serveur web avec Flask](#3-serveur-web-avec-flask)
4. [API REST](#4-api-rest)
5. [WebSockets temps réel](#5-websockets-temps-réel)
6. [MQTT pour IoT](#6-mqtt-pour-iot)
7. [Base de données](#7-base-de-données)
8. [Serveur de fichiers](#8-serveur-de-fichiers)
9. [VPN et accès distant](#9-vpn-et-accès-distant)
10. [Sécurité réseau](#10-sécurité-réseau)
11. [Projets pratiques](#11-projets-pratiques)
12. [Exercices](#12-exercices)

---

## 1. Fondamentaux réseau

### Adresses IP

```bash
# Afficher la configuration réseau
ip addr show

# Ou version courte
ip a

# Sortie exemple :
# eth0: inet 192.168.1.100/24 brd 192.168.1.255
# wlan0: inet 192.168.1.101/24 brd 192.168.1.255
```

### Types d'adresses

| Type | Plage | Usage |
|------|-------|-------|
| Privée Classe A | 10.0.0.0 - 10.255.255.255 | Grands réseaux |
| Privée Classe B | 172.16.0.0 - 172.31.255.255 | Moyens réseaux |
| Privée Classe C | 192.168.0.0 - 192.168.255.255 | Petits réseaux (domicile) |
| Localhost | 127.0.0.1 | Machine locale |

### Ports courants

| Port | Service |
|------|---------|
| 22 | SSH |
| 80 | HTTP |
| 443 | HTTPS |
| 1883 | MQTT |
| 3306 | MySQL |
| 5432 | PostgreSQL |
| 5000 | Flask (dev) |
| 8080 | HTTP alternatif |

### Commandes réseau essentielles

```bash
# Ping : tester la connectivité
ping -c 4 google.com

# Traceroute : chemin vers une destination
traceroute google.com

# Netstat : connexions actives
netstat -tuln

# SS : connexions (moderne)
ss -tuln

# Nmap : scanner un réseau (installer: sudo apt install nmap)
nmap 192.168.1.0/24

# Curl : tester des requêtes HTTP
curl http://example.com
curl -X POST -d "data=test" http://api.example.com

# Wget : télécharger
wget http://example.com/fichier.zip
```

---

## 2. Configuration réseau avancée

### IP statique

```bash
# Éditer dhcpcd.conf
sudo nano /etc/dhcpcd.conf

# Ajouter à la fin :
interface eth0
static ip_address=192.168.1.100/24
static routers=192.168.1.1
static domain_name_servers=192.168.1.1 8.8.8.8

# Pour WiFi
interface wlan0
static ip_address=192.168.1.101/24
static routers=192.168.1.1
static domain_name_servers=192.168.1.1 8.8.8.8

# Redémarrer le service
sudo systemctl restart dhcpcd
```

### Configuration WiFi

```bash
# Configurer le WiFi
sudo nano /etc/wpa_supplicant/wpa_supplicant.conf

# Contenu :
country=FR
ctrl_interface=DIR=/var/run/wpa_supplicant GROUP=netdev
update_config=1

network={
    ssid="NomDuReseau"
    psk="MotDePasse"
    priority=1
}

# Plusieurs réseaux
network={
    ssid="Reseau1"
    psk="mdp1"
    priority=2
}
network={
    ssid="Reseau2"
    psk="mdp2"
    priority=1
}
```

### Point d'accès WiFi (Hotspot)

```bash
# Installer hostapd et dnsmasq
sudo apt install hostapd dnsmasq

# Configurer hostapd
sudo nano /etc/hostapd/hostapd.conf
```

```ini
interface=wlan0
driver=nl80211
ssid=PiHotspot
hw_mode=g
channel=7
wmm_enabled=0
macaddr_acl=0
auth_algs=1
ignore_broadcast_ssid=0
wpa=2
wpa_passphrase=motdepasse123
wpa_key_mgmt=WPA-PSK
rsn_pairwise=CCMP
```

```bash
# Configurer dnsmasq
sudo nano /etc/dnsmasq.conf
```

```ini
interface=wlan0
dhcp-range=192.168.4.2,192.168.4.20,255.255.255.0,24h
```

```bash
# IP statique pour wlan0
# Dans /etc/dhcpcd.conf :
interface wlan0
static ip_address=192.168.4.1/24
nohook wpa_supplicant

# Activer et démarrer
sudo systemctl unmask hostapd
sudo systemctl enable hostapd
sudo systemctl start hostapd
sudo systemctl restart dnsmasq
```

---

## 3. Serveur web avec Flask

### Installation

```bash
pip3 install flask
```

### Application minimale

```python
#!/usr/bin/env python3
"""
app_simple.py - Serveur Flask minimal
"""

from flask import Flask

app = Flask(__name__)

@app.route('/')
def accueil():
    return '<h1>Bienvenue sur le Raspberry Pi!</h1>'

@app.route('/bonjour/<nom>')
def bonjour(nom):
    return f'<h1>Bonjour, {nom}!</h1>'

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
```

### Templates HTML

Structure du projet :
```
projet/
├── app.py
├── templates/
│   ├── base.html
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

**templates/base.html :**
```html
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}Mon Site{% endblock %}</title>
    <link rel="stylesheet" href="{{ url_for('static', filename='css/style.css') }}">
</head>
<body>
    <nav>
        <a href="/">Accueil</a>
        <a href="/capteurs">Capteurs</a>
    </nav>

    <main>
        {% block content %}{% endblock %}
    </main>

    <script src="{{ url_for('static', filename='js/script.js') }}"></script>
</body>
</html>
```

**templates/index.html :**
```html
{% extends "base.html" %}

{% block title %}Accueil{% endblock %}

{% block content %}
<h1>Tableau de bord Raspberry Pi</h1>
<p>Température CPU : {{ temperature }}°C</p>
<p>Utilisation mémoire : {{ memoire }}%</p>
{% endblock %}
```

**app.py :**
```python
#!/usr/bin/env python3
"""
app.py - Application Flask avec templates
"""

from flask import Flask, render_template
import subprocess

app = Flask(__name__)

def get_cpu_temp():
    """Récupère la température du CPU"""
    result = subprocess.run(['vcgencmd', 'measure_temp'],
                          capture_output=True, text=True)
    temp = result.stdout.replace('temp=', '').replace("'C\n", '')
    return float(temp)

def get_memory_usage():
    """Récupère l'utilisation mémoire"""
    with open('/proc/meminfo', 'r') as f:
        lines = f.readlines()
        total = int(lines[0].split()[1])
        available = int(lines[2].split()[1])
        used = ((total - available) / total) * 100
        return round(used, 1)

@app.route('/')
def index():
    return render_template('index.html',
                          temperature=get_cpu_temp(),
                          memoire=get_memory_usage())

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

### Dashboard avec données GPIO

```python
#!/usr/bin/env python3
"""
dashboard_gpio.py - Dashboard avec contrôle GPIO
"""

from flask import Flask, render_template, jsonify, request
from gpiozero import LED, Button, CPUTemperature
import adafruit_dht
import board

app = Flask(__name__)

# Configuration GPIO
led = LED(17)
bouton = Button(18)
cpu = CPUTemperature()

# DHT22 (optionnel)
try:
    dht = adafruit_dht.DHT22(board.D4)
except:
    dht = None

@app.route('/')
def index():
    return render_template('dashboard.html')

@app.route('/api/status')
def status():
    """Retourne l'état actuel"""
    data = {
        'led': led.is_lit,
        'bouton': bouton.is_pressed,
        'cpu_temp': cpu.temperature
    }

    if dht:
        try:
            data['temperature'] = dht.temperature
            data['humidite'] = dht.humidity
        except:
            pass

    return jsonify(data)

@app.route('/api/led', methods=['POST'])
def controle_led():
    """Contrôle la LED"""
    action = request.json.get('action')

    if action == 'on':
        led.on()
    elif action == 'off':
        led.off()
    elif action == 'toggle':
        led.toggle()

    return jsonify({'status': 'ok', 'led': led.is_lit})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

**templates/dashboard.html :**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Dashboard Pi</title>
    <style>
        body { font-family: Arial; margin: 20px; }
        .card { border: 1px solid #ccc; padding: 15px; margin: 10px; }
        .on { background: #4CAF50; color: white; }
        .off { background: #f44336; color: white; }
        button { padding: 10px 20px; margin: 5px; cursor: pointer; }
    </style>
</head>
<body>
    <h1>Dashboard Raspberry Pi</h1>

    <div class="card">
        <h2>LED</h2>
        <p>État: <span id="led-status">-</span></p>
        <button onclick="controlLed('on')">Allumer</button>
        <button onclick="controlLed('off')">Éteindre</button>
        <button onclick="controlLed('toggle')">Toggle</button>
    </div>

    <div class="card">
        <h2>Capteurs</h2>
        <p>Température CPU: <span id="cpu-temp">-</span>°C</p>
        <p>Température: <span id="temp">-</span>°C</p>
        <p>Humidité: <span id="hum">-</span>%</p>
    </div>

    <script>
        function updateStatus() {
            fetch('/api/status')
                .then(response => response.json())
                .then(data => {
                    document.getElementById('led-status').textContent =
                        data.led ? 'ON' : 'OFF';
                    document.getElementById('cpu-temp').textContent =
                        data.cpu_temp.toFixed(1);
                    if (data.temperature) {
                        document.getElementById('temp').textContent =
                            data.temperature.toFixed(1);
                        document.getElementById('hum').textContent =
                            data.humidite.toFixed(1);
                    }
                });
        }

        function controlLed(action) {
            fetch('/api/led', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({action: action})
            }).then(() => updateStatus());
        }

        setInterval(updateStatus, 2000);
        updateStatus();
    </script>
</body>
</html>
```

---

## 4. API REST

### Conception d'une API RESTful

```python
#!/usr/bin/env python3
"""
api_rest.py - API REST complète
"""

from flask import Flask, jsonify, request, abort
from datetime import datetime
import json

app = Flask(__name__)

# Base de données en mémoire (simulée)
capteurs = {
    1: {'id': 1, 'nom': 'Salon', 'type': 'temperature', 'valeur': 21.5},
    2: {'id': 2, 'nom': 'Chambre', 'type': 'humidity', 'valeur': 45.0},
}
prochain_id = 3

# GET /api/capteurs - Liste tous les capteurs
@app.route('/api/capteurs', methods=['GET'])
def liste_capteurs():
    return jsonify({
        'capteurs': list(capteurs.values()),
        'total': len(capteurs)
    })

# GET /api/capteurs/<id> - Obtient un capteur spécifique
@app.route('/api/capteurs/<int:id>', methods=['GET'])
def get_capteur(id):
    if id not in capteurs:
        abort(404, description="Capteur non trouvé")
    return jsonify(capteurs[id])

# POST /api/capteurs - Crée un nouveau capteur
@app.route('/api/capteurs', methods=['POST'])
def creer_capteur():
    global prochain_id

    if not request.json:
        abort(400, description="JSON requis")

    if 'nom' not in request.json or 'type' not in request.json:
        abort(400, description="'nom' et 'type' requis")

    capteur = {
        'id': prochain_id,
        'nom': request.json['nom'],
        'type': request.json['type'],
        'valeur': request.json.get('valeur', 0),
        'cree_le': datetime.now().isoformat()
    }

    capteurs[prochain_id] = capteur
    prochain_id += 1

    return jsonify(capteur), 201

# PUT /api/capteurs/<id> - Met à jour un capteur
@app.route('/api/capteurs/<int:id>', methods=['PUT'])
def update_capteur(id):
    if id not in capteurs:
        abort(404)

    if not request.json:
        abort(400)

    capteur = capteurs[id]

    if 'nom' in request.json:
        capteur['nom'] = request.json['nom']
    if 'valeur' in request.json:
        capteur['valeur'] = request.json['valeur']

    capteur['modifie_le'] = datetime.now().isoformat()

    return jsonify(capteur)

# DELETE /api/capteurs/<id> - Supprime un capteur
@app.route('/api/capteurs/<int:id>', methods=['DELETE'])
def delete_capteur(id):
    if id not in capteurs:
        abort(404)

    del capteurs[id]
    return '', 204

# Gestion des erreurs
@app.errorhandler(404)
def not_found(error):
    return jsonify({'erreur': str(error)}), 404

@app.errorhandler(400)
def bad_request(error):
    return jsonify({'erreur': str(error)}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
```

### Client API en Python

```python
#!/usr/bin/env python3
"""
client_api.py - Client pour l'API REST
"""

import requests

BASE_URL = 'http://raspberrypi.local:5000/api'

# GET tous les capteurs
response = requests.get(f'{BASE_URL}/capteurs')
print("Tous les capteurs:", response.json())

# POST nouveau capteur
nouveau = {
    'nom': 'Cuisine',
    'type': 'temperature',
    'valeur': 23.5
}
response = requests.post(f'{BASE_URL}/capteurs', json=nouveau)
print("Créé:", response.json())

# GET un capteur
response = requests.get(f'{BASE_URL}/capteurs/1')
print("Capteur 1:", response.json())

# PUT mise à jour
update = {'valeur': 25.0}
response = requests.put(f'{BASE_URL}/capteurs/1', json=update)
print("Mis à jour:", response.json())

# DELETE
response = requests.delete(f'{BASE_URL}/capteurs/3')
print("Supprimé:", response.status_code)
```

---

## 5. WebSockets temps réel

### Installation

```bash
pip3 install flask-socketio eventlet
```

### Serveur WebSocket

```python
#!/usr/bin/env python3
"""
websocket_server.py - Serveur WebSocket temps réel
"""

from flask import Flask, render_template
from flask_socketio import SocketIO, emit
from gpiozero import CPUTemperature
import adafruit_dht
import board
import threading
import time

app = Flask(__name__)
app.config['SECRET_KEY'] = 'secret!'
socketio = SocketIO(app, cors_allowed_origins="*")

cpu = CPUTemperature()
dht = adafruit_dht.DHT22(board.D4)

def thread_capteurs():
    """Envoie les données des capteurs en continu"""
    while True:
        try:
            data = {
                'cpu_temp': round(cpu.temperature, 1),
                'timestamp': time.strftime('%H:%M:%S')
            }

            try:
                data['temperature'] = round(dht.temperature, 1)
                data['humidite'] = round(dht.humidity, 1)
            except:
                pass

            socketio.emit('capteurs', data)

        except Exception as e:
            print(f"Erreur: {e}")

        time.sleep(2)

@app.route('/')
def index():
    return render_template('websocket.html')

@socketio.on('connect')
def handle_connect():
    print('Client connecté')
    emit('message', {'data': 'Connecté au serveur!'})

@socketio.on('disconnect')
def handle_disconnect():
    print('Client déconnecté')

@socketio.on('commande')
def handle_commande(data):
    print(f"Commande reçue: {data}")
    # Traiter la commande (ex: contrôler un GPIO)
    emit('reponse', {'status': 'ok', 'commande': data})

if __name__ == '__main__':
    # Démarrer le thread des capteurs
    thread = threading.Thread(target=thread_capteurs, daemon=True)
    thread.start()

    socketio.run(app, host='0.0.0.0', port=5000)
```

**templates/websocket.html :**
```html
<!DOCTYPE html>
<html>
<head>
    <title>WebSocket Temps Réel</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/socket.io/4.0.1/socket.io.js"></script>
    <style>
        body { font-family: Arial; margin: 20px; }
        .valeur { font-size: 2em; color: #333; }
        .card { border: 1px solid #ddd; padding: 20px; margin: 10px; display: inline-block; }
        #log { background: #f5f5f5; padding: 10px; height: 200px; overflow-y: auto; }
    </style>
</head>
<body>
    <h1>Données Temps Réel</h1>

    <div class="card">
        <h3>CPU</h3>
        <div class="valeur"><span id="cpu">-</span>°C</div>
    </div>

    <div class="card">
        <h3>Température</h3>
        <div class="valeur"><span id="temp">-</span>°C</div>
    </div>

    <div class="card">
        <h3>Humidité</h3>
        <div class="valeur"><span id="hum">-</span>%</div>
    </div>

    <p>Dernière mise à jour: <span id="timestamp">-</span></p>

    <h2>Log</h2>
    <div id="log"></div>

    <script>
        const socket = io();

        socket.on('connect', function() {
            log('Connecté au serveur');
        });

        socket.on('capteurs', function(data) {
            document.getElementById('cpu').textContent = data.cpu_temp;
            document.getElementById('timestamp').textContent = data.timestamp;

            if (data.temperature) {
                document.getElementById('temp').textContent = data.temperature;
                document.getElementById('hum').textContent = data.humidite;
            }
        });

        socket.on('message', function(data) {
            log(data.data);
        });

        function log(message) {
            const logDiv = document.getElementById('log');
            const time = new Date().toLocaleTimeString();
            logDiv.innerHTML += `<p>[${time}] ${message}</p>`;
            logDiv.scrollTop = logDiv.scrollHeight;
        }
    </script>
</body>
</html>
```

---

## 6. MQTT pour IoT

### Présentation MQTT

MQTT (Message Queuing Telemetry Transport) est un protocole léger idéal pour l'IoT :

```
                     ┌──────────────┐
                     │   Broker     │
                     │   (Mosquitto)│
                     └──────┬───────┘
                            │
           ┌────────────────┼────────────────┐
           │                │                │
           ▼                ▼                ▼
    ┌────────────┐   ┌────────────┐   ┌────────────┐
    │ Publisher  │   │ Subscriber │   │ Both       │
    │ (Capteur)  │   │ (Dashboard)│   │ (Pi)       │
    └────────────┘   └────────────┘   └────────────┘

Concepts :
- Topic : chemin de message (ex: maison/salon/temperature)
- Publish : envoyer un message sur un topic
- Subscribe : s'abonner à un topic pour recevoir les messages
- QoS : qualité de service (0, 1, 2)
```

### Installation du broker Mosquitto

```bash
# Installer Mosquitto
sudo apt install mosquitto mosquitto-clients

# Configurer
sudo nano /etc/mosquitto/mosquitto.conf
```

```ini
listener 1883
allow_anonymous true
```

```bash
# Redémarrer
sudo systemctl restart mosquitto

# Test en ligne de commande
# Terminal 1 : s'abonner
mosquitto_sub -t "test/topic"

# Terminal 2 : publier
mosquitto_pub -t "test/topic" -m "Hello MQTT!"
```

### Client MQTT en Python

```bash
pip3 install paho-mqtt
```

```python
#!/usr/bin/env python3
"""
mqtt_publisher.py - Publier des données de capteurs
"""

import paho.mqtt.client as mqtt
from gpiozero import CPUTemperature
import adafruit_dht
import board
import time
import json

# Configuration
BROKER = "localhost"
PORT = 1883
TOPIC_BASE = "maison/raspberry"

# Capteurs
cpu = CPUTemperature()
dht = adafruit_dht.DHT22(board.D4)

# Client MQTT
client = mqtt.Client()

def on_connect(client, userdata, flags, rc):
    print(f"Connecté au broker (code: {rc})")

client.on_connect = on_connect
client.connect(BROKER, PORT, 60)
client.loop_start()

try:
    while True:
        # Collecter les données
        data = {
            'cpu_temp': round(cpu.temperature, 1),
            'timestamp': time.strftime('%Y-%m-%d %H:%M:%S')
        }

        try:
            data['temperature'] = round(dht.temperature, 1)
            data['humidite'] = round(dht.humidity, 1)
        except:
            pass

        # Publier sur différents topics
        client.publish(f"{TOPIC_BASE}/cpu", data['cpu_temp'])

        if 'temperature' in data:
            client.publish(f"{TOPIC_BASE}/temperature", data['temperature'])
            client.publish(f"{TOPIC_BASE}/humidite", data['humidite'])

        # Publier toutes les données en JSON
        client.publish(f"{TOPIC_BASE}/all", json.dumps(data))

        print(f"Publié: {data}")
        time.sleep(5)

except KeyboardInterrupt:
    client.loop_stop()
    client.disconnect()
```

### Subscriber MQTT

```python
#!/usr/bin/env python3
"""
mqtt_subscriber.py - S'abonner aux données
"""

import paho.mqtt.client as mqtt
import json

BROKER = "localhost"
PORT = 1883
TOPICS = [
    ("maison/#", 0),  # Tous les messages sous maison/
]

def on_connect(client, userdata, flags, rc):
    print(f"Connecté (code: {rc})")
    for topic, qos in TOPICS:
        client.subscribe(topic, qos)
        print(f"Abonné à: {topic}")

def on_message(client, userdata, msg):
    topic = msg.topic
    payload = msg.payload.decode()

    try:
        data = json.loads(payload)
        print(f"[{topic}] {json.dumps(data, indent=2)}")
    except:
        print(f"[{topic}] {payload}")

client = mqtt.Client()
client.on_connect = on_connect
client.on_message = on_message

client.connect(BROKER, PORT, 60)
client.loop_forever()
```

### Contrôle GPIO via MQTT

```python
#!/usr/bin/env python3
"""
mqtt_gpio.py - Contrôler GPIO via MQTT
"""

import paho.mqtt.client as mqtt
from gpiozero import LED
import json

# GPIO
leds = {
    'salon': LED(17),
    'chambre': LED(27),
    'cuisine': LED(22)
}

BROKER = "localhost"
TOPIC_COMMANDE = "maison/commande/#"
TOPIC_STATUS = "maison/status"

def on_connect(client, userdata, flags, rc):
    print("Connecté au broker")
    client.subscribe(TOPIC_COMMANDE)

def on_message(client, userdata, msg):
    topic = msg.topic
    payload = msg.payload.decode().lower()

    # Extraire la pièce du topic
    # maison/commande/salon → salon
    parts = topic.split('/')
    if len(parts) >= 3:
        piece = parts[2]

        if piece in leds:
            if payload in ['on', '1', 'true']:
                leds[piece].on()
                print(f"{piece} allumé")
            elif payload in ['off', '0', 'false']:
                leds[piece].off()
                print(f"{piece} éteint")
            elif payload == 'toggle':
                leds[piece].toggle()
                print(f"{piece} basculé")

            # Publier le statut
            status = {piece: leds[piece].is_lit for piece in leds}
            client.publish(TOPIC_STATUS, json.dumps(status))

client = mqtt.Client()
client.on_connect = on_connect
client.on_message = on_message

client.connect(BROKER)
client.loop_forever()
```

---

## 7. Base de données

### SQLite (léger, intégré)

```python
#!/usr/bin/env python3
"""
sqlite_capteurs.py - Stocker les données dans SQLite
"""

import sqlite3
from datetime import datetime

# Connexion (crée le fichier si inexistant)
conn = sqlite3.connect('capteurs.db')
cursor = conn.cursor()

# Créer la table
cursor.execute('''
    CREATE TABLE IF NOT EXISTS mesures (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        capteur TEXT NOT NULL,
        valeur REAL NOT NULL,
        unite TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
''')
conn.commit()

def ajouter_mesure(capteur, valeur, unite=''):
    """Ajoute une mesure"""
    cursor.execute('''
        INSERT INTO mesures (capteur, valeur, unite)
        VALUES (?, ?, ?)
    ''', (capteur, valeur, unite))
    conn.commit()

def lire_mesures(capteur=None, limite=10):
    """Lit les dernières mesures"""
    if capteur:
        cursor.execute('''
            SELECT * FROM mesures
            WHERE capteur = ?
            ORDER BY timestamp DESC
            LIMIT ?
        ''', (capteur, limite))
    else:
        cursor.execute('''
            SELECT * FROM mesures
            ORDER BY timestamp DESC
            LIMIT ?
        ''', (limite,))

    return cursor.fetchall()

def moyenne_journaliere(capteur):
    """Calcule la moyenne du jour"""
    cursor.execute('''
        SELECT AVG(valeur), COUNT(*)
        FROM mesures
        WHERE capteur = ?
        AND date(timestamp) = date('now')
    ''', (capteur,))
    return cursor.fetchone()

# Exemple d'utilisation
ajouter_mesure('temperature', 21.5, '°C')
ajouter_mesure('humidite', 45.0, '%')

print("Dernières mesures:")
for m in lire_mesures():
    print(m)

avg, count = moyenne_journaliere('temperature')
print(f"Moyenne température: {avg}°C ({count} mesures)")

conn.close()
```

### Flask + SQLite

```python
#!/usr/bin/env python3
"""
flask_sqlite.py - API avec base de données
"""

from flask import Flask, jsonify, request
import sqlite3
from datetime import datetime

app = Flask(__name__)
DATABASE = 'capteurs.db'

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with get_db() as conn:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS mesures (
                id INTEGER PRIMARY KEY,
                capteur TEXT,
                valeur REAL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ''')

@app.route('/api/mesures', methods=['GET'])
def get_mesures():
    capteur = request.args.get('capteur')
    limite = request.args.get('limite', 100, type=int)

    with get_db() as conn:
        if capteur:
            rows = conn.execute('''
                SELECT * FROM mesures
                WHERE capteur = ?
                ORDER BY timestamp DESC
                LIMIT ?
            ''', (capteur, limite)).fetchall()
        else:
            rows = conn.execute('''
                SELECT * FROM mesures
                ORDER BY timestamp DESC
                LIMIT ?
            ''', (limite,)).fetchall()

    return jsonify([dict(row) for row in rows])

@app.route('/api/mesures', methods=['POST'])
def add_mesure():
    data = request.json

    with get_db() as conn:
        conn.execute('''
            INSERT INTO mesures (capteur, valeur)
            VALUES (?, ?)
        ''', (data['capteur'], data['valeur']))

    return jsonify({'status': 'ok'}), 201

if __name__ == '__main__':
    init_db()
    app.run(host='0.0.0.0', port=5000)
```

---

## 8. Serveur de fichiers

### Serveur Samba (partage Windows)

```bash
# Installer Samba
sudo apt install samba samba-common-bin

# Créer un dossier partagé
mkdir ~/partage
chmod 777 ~/partage

# Configurer Samba
sudo nano /etc/samba/smb.conf
```

Ajouter à la fin :
```ini
[partage]
path = /home/pi/partage
browseable = yes
writeable = yes
guest ok = yes
create mask = 0777
directory mask = 0777
```

```bash
# Définir le mot de passe Samba
sudo smbpasswd -a pi

# Redémarrer
sudo systemctl restart smbd

# Accéder depuis Windows: \\raspberrypi\partage
```

### Serveur FTP

```bash
# Installer vsftpd
sudo apt install vsftpd

# Configurer
sudo nano /etc/vsftpd.conf
```

```ini
anonymous_enable=NO
local_enable=YES
write_enable=YES
local_umask=022
chroot_local_user=YES
allow_writeable_chroot=YES
```

```bash
sudo systemctl restart vsftpd
```

### Serveur de fichiers Python (simple)

```python
#!/usr/bin/env python3
"""
serveur_fichiers.py - Serveur de fichiers simple
"""

from flask import Flask, send_from_directory, request, jsonify
import os

app = Flask(__name__)
UPLOAD_FOLDER = '/home/pi/uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route('/files')
def liste_fichiers():
    fichiers = os.listdir(UPLOAD_FOLDER)
    return jsonify(fichiers)

@app.route('/files/<filename>')
def telecharger(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

@app.route('/upload', methods=['POST'])
def upload():
    if 'file' not in request.files:
        return 'Pas de fichier', 400

    file = request.files['file']
    file.save(os.path.join(UPLOAD_FOLDER, file.filename))
    return 'OK', 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

---

## 9. VPN et accès distant

### WireGuard (VPN moderne)

```bash
# Installer WireGuard
sudo apt install wireguard

# Générer les clés
wg genkey | tee privatekey | wg pubkey > publickey

# Configuration
sudo nano /etc/wireguard/wg0.conf
```

```ini
[Interface]
PrivateKey = <votre_clé_privée>
Address = 10.0.0.1/24
ListenPort = 51820

[Peer]
PublicKey = <clé_publique_client>
AllowedIPs = 10.0.0.2/32
```

```bash
# Démarrer
sudo wg-quick up wg0

# Activer au démarrage
sudo systemctl enable wg-quick@wg0
```

### ngrok (accès rapide depuis Internet)

```bash
# Installer ngrok
wget https://bin.equinox.io/c/4VmDzA7iaHb/ngrok-stable-linux-arm.zip
unzip ngrok-stable-linux-arm.zip
sudo mv ngrok /usr/local/bin/

# Configurer (créer un compte sur ngrok.com)
ngrok authtoken <votre_token>

# Exposer un port
ngrok http 5000
# Donne une URL publique temporaire
```

### Tailscale (VPN simple)

```bash
# Installer
curl -fsSL https://tailscale.com/install.sh | sh

# Connecter
sudo tailscale up

# Obtenir l'IP Tailscale
tailscale ip -4
```

---

## 10. Sécurité réseau

### Pare-feu UFW

```bash
# Installer UFW
sudo apt install ufw

# Règles par défaut
sudo ufw default deny incoming
sudo ufw default allow outgoing

# Autoriser SSH
sudo ufw allow ssh
# ou
sudo ufw allow 22

# Autoriser HTTP/HTTPS
sudo ufw allow 80
sudo ufw allow 443

# Autoriser un port spécifique
sudo ufw allow 5000

# Activer
sudo ufw enable

# Statut
sudo ufw status verbose
```

### Fail2ban (protection brute-force)

```bash
# Installer
sudo apt install fail2ban

# Configurer
sudo nano /etc/fail2ban/jail.local
```

```ini
[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 5

[sshd]
enabled = true
port = ssh
filter = sshd
logpath = /var/log/auth.log
maxretry = 3
```

```bash
# Redémarrer
sudo systemctl restart fail2ban

# Statut
sudo fail2ban-client status sshd
```

### HTTPS avec Let's Encrypt

```bash
# Installer Certbot
sudo apt install certbot python3-certbot-nginx

# Obtenir un certificat (nécessite nom de domaine)
sudo certbot --nginx -d mondomaine.com

# Renouvellement automatique
sudo certbot renew --dry-run
```

---

## 11. Projets pratiques

### Projet 1 : Station météo connectée

```python
#!/usr/bin/env python3
"""
station_meteo_complete.py - Station météo avec web, MQTT et base de données
"""

from flask import Flask, render_template, jsonify
from flask_socketio import SocketIO
import paho.mqtt.client as mqtt
import sqlite3
import threading
import time
from gpiozero import CPUTemperature
import adafruit_dht
import board

app = Flask(__name__)
socketio = SocketIO(app)

# Capteurs
cpu = CPUTemperature()
dht = adafruit_dht.DHT22(board.D4)

# MQTT
mqtt_client = mqtt.Client()
mqtt_client.connect("localhost", 1883)

# Base de données
def init_db():
    conn = sqlite3.connect('meteo.db')
    conn.execute('''
        CREATE TABLE IF NOT EXISTS mesures (
            id INTEGER PRIMARY KEY,
            temperature REAL,
            humidite REAL,
            cpu_temp REAL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def sauvegarder_mesure(temp, hum, cpu_t):
    conn = sqlite3.connect('meteo.db')
    conn.execute('''
        INSERT INTO mesures (temperature, humidite, cpu_temp)
        VALUES (?, ?, ?)
    ''', (temp, hum, cpu_t))
    conn.commit()
    conn.close()

def thread_capteurs():
    while True:
        try:
            cpu_t = round(cpu.temperature, 1)
            temp = None
            hum = None

            try:
                temp = round(dht.temperature, 1)
                hum = round(dht.humidity, 1)
            except:
                pass

            data = {
                'cpu_temp': cpu_t,
                'temperature': temp,
                'humidite': hum,
                'timestamp': time.strftime('%H:%M:%S')
            }

            # WebSocket
            socketio.emit('update', data)

            # MQTT
            mqtt_client.publish('meteo/data', str(data))

            # Base de données
            if temp is not None:
                sauvegarder_mesure(temp, hum, cpu_t)

        except Exception as e:
            print(f"Erreur: {e}")

        time.sleep(60)

@app.route('/')
def index():
    return render_template('station.html')

@app.route('/api/historique')
def historique():
    conn = sqlite3.connect('meteo.db')
    conn.row_factory = sqlite3.Row
    rows = conn.execute('''
        SELECT * FROM mesures
        ORDER BY timestamp DESC
        LIMIT 100
    ''').fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])

if __name__ == '__main__':
    init_db()
    thread = threading.Thread(target=thread_capteurs, daemon=True)
    thread.start()
    socketio.run(app, host='0.0.0.0', port=5000)
```

---

## 12. Exercices

### Exercice 1 : API de contrôle GPIO

Créez une API REST complète pour contrôler plusieurs LEDs avec des endpoints GET/POST.

<details>
<summary>Solution</summary>

```python
from flask import Flask, jsonify, request
from gpiozero import LED

app = Flask(__name__)
leds = {str(i): LED(pin) for i, pin in enumerate([17, 27, 22], 1)}

@app.route('/api/leds', methods=['GET'])
def get_leds():
    return jsonify({k: v.is_lit for k, v in leds.items()})

@app.route('/api/leds/<id>', methods=['GET'])
def get_led(id):
    if id in leds:
        return jsonify({'id': id, 'on': leds[id].is_lit})
    return jsonify({'error': 'Not found'}), 404

@app.route('/api/leds/<id>', methods=['POST'])
def set_led(id):
    if id not in leds:
        return jsonify({'error': 'Not found'}), 404
    action = request.json.get('action')
    if action == 'on':
        leds[id].on()
    elif action == 'off':
        leds[id].off()
    elif action == 'toggle':
        leds[id].toggle()
    return jsonify({'id': id, 'on': leds[id].is_lit})

app.run(host='0.0.0.0', port=5000)
```
</details>

### Exercice 2 : Dashboard temps réel

Créez un dashboard avec WebSocket qui affiche les données de plusieurs capteurs en temps réel.

### Exercice 3 : Système domotique MQTT

Créez un système où plusieurs Raspberry Pi communiquent via MQTT pour contrôler des appareils.

---

**Félicitations !** Vous maîtrisez maintenant les concepts réseau essentiels pour créer des projets IoT connectés avec votre Raspberry Pi.

➡️ **Prochain module** : [Module 9 - Automatisation et IoT](../09_Automatisation_et_IoT/09_cours.md)
