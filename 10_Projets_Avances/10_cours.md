# Module 10 : Projets Avancés

## Table des matières

1. [Introduction aux projets avancés](#1-introduction-aux-projets-avancés)
2. [Robotique mobile](#2-robotique-mobile)
3. [Machine Learning sur Pi](#3-machine-learning-sur-pi)
4. [Cluster de Raspberry Pi](#4-cluster-de-raspberry-pi)
5. [Serveur multimédia](#5-serveur-multimédia)
6. [NAS (Network Attached Storage)](#6-nas-network-attached-storage)
7. [Console de jeux rétro](#7-console-de-jeux-rétro)
8. [Station météo professionnelle](#8-station-météo-professionnelle)
9. [Système de surveillance complet](#9-système-de-surveillance-complet)
10. [Drone et véhicules autonomes](#10-drone-et-véhicules-autonomes)
11. [Projets complets guidés](#11-projets-complets-guidés)
12. [Ressources et communauté](#12-ressources-et-communauté)

---

## 1. Introduction aux projets avancés

### Prérequis

Pour aborder ce module, vous devez maîtriser :
- Les GPIO et capteurs (Modules 4-5)
- Les protocoles de communication (Module 6)
- La programmation réseau (Module 8)
- L'automatisation (Module 9)

### Matériel avancé recommandé

| Composant | Usage |
|-----------|-------|
| Raspberry Pi 4 (4-8 Go) | Projets gourmands en RAM |
| SSD USB | Performances et fiabilité |
| Caméra HQ | Vision avancée |
| HAT moteur | Robotique |
| GPS, IMU | Navigation |
| Écran tactile | Interface locale |

---

## 2. Robotique mobile

### Architecture d'un robot

```
┌─────────────────────────────────────────────────────────────┐
│                      RASPBERRY PI                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Vision    │  │  Décision   │  │  Contrôle   │         │
│  │  (Caméra)   │  │   (IA/ML)   │  │  (Moteurs)  │         │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘         │
└─────────┼────────────────┼────────────────┼─────────────────┘
          │                │                │
          ▼                │                ▼
     ┌─────────┐           │         ┌───────────┐
     │ Caméra  │           │         │  L298N    │
     └─────────┘           │         │  Driver   │
                           │         └─────┬─────┘
                           │               │
                    ┌──────┴──────┐   ┌────┴────┐
                    │  Capteurs   │   │ Moteurs │
                    │ (ultrason,  │   │  DC     │
                    │  IR, IMU)   │   └─────────┘
                    └─────────────┘
```

### Robot à 2 roues avec évitement d'obstacles

```python
#!/usr/bin/env python3
"""
robot_evitement.py - Robot mobile avec évitement d'obstacles
"""

from gpiozero import Robot, DistanceSensor
from time import sleep
import random

# Configuration
robot = Robot(left=(17, 27), right=(22, 23))
capteur_avant = DistanceSensor(echo=24, trigger=25)
capteur_gauche = DistanceSensor(echo=5, trigger=6)
capteur_droite = DistanceSensor(echo=13, trigger=19)

# Paramètres
DISTANCE_MIN = 0.3  # 30 cm
VITESSE = 0.7

class RobotAutonome:
    def __init__(self):
        self.etat = 'exploration'

    def lire_distances(self):
        return {
            'avant': capteur_avant.distance * 100,
            'gauche': capteur_gauche.distance * 100,
            'droite': capteur_droite.distance * 100
        }

    def avancer(self, vitesse=VITESSE):
        robot.forward(vitesse)

    def reculer(self, vitesse=VITESSE):
        robot.backward(vitesse)

    def tourner_gauche(self, duree=0.5):
        robot.left(VITESSE)
        sleep(duree)
        robot.stop()

    def tourner_droite(self, duree=0.5):
        robot.right(VITESSE)
        sleep(duree)
        robot.stop()

    def stop(self):
        robot.stop()

    def eviter_obstacle(self, distances):
        """Stratégie d'évitement"""
        self.stop()
        self.reculer()
        sleep(0.3)
        self.stop()

        # Choisir la direction avec le plus d'espace
        if distances['gauche'] > distances['droite']:
            self.tourner_gauche(0.5)
        else:
            self.tourner_droite(0.5)

    def explorer(self):
        """Boucle d'exploration autonome"""
        print("Mode exploration activé")

        try:
            while True:
                distances = self.lire_distances()
                print(f"Distances: {distances}")

                if distances['avant'] < DISTANCE_MIN * 100:
                    print("Obstacle détecté !")
                    self.eviter_obstacle(distances)
                else:
                    self.avancer()

                sleep(0.1)

        except KeyboardInterrupt:
            self.stop()
            print("Arrêt du robot")

# Démarrer
robot_auto = RobotAutonome()
robot_auto.explorer()
```

### Robot suiveur de ligne

```python
#!/usr/bin/env python3
"""
robot_ligne.py - Robot suiveur de ligne avec 3 capteurs IR
"""

from gpiozero import Robot, LineSensor
from time import sleep

# Moteurs
robot = Robot(left=(17, 27), right=(22, 23))

# Capteurs IR (retournent True si ligne noire détectée)
capteur_gauche = LineSensor(5)
capteur_centre = LineSensor(6)
capteur_droite = LineSensor(13)

# Vitesses
VITESSE_NORMALE = 0.6
VITESSE_VIRAGE = 0.4

def suivre_ligne():
    """Algorithme de suivi de ligne"""

    while True:
        g = capteur_gauche.value  # 1 = ligne, 0 = blanc
        c = capteur_centre.value
        d = capteur_droite.value

        if c and not g and not d:
            # Sur la ligne : avancer
            robot.forward(VITESSE_NORMALE)

        elif g and not d:
            # Ligne à gauche : tourner à gauche
            robot.left(VITESSE_VIRAGE)

        elif d and not g:
            # Ligne à droite : tourner à droite
            robot.right(VITESSE_VIRAGE)

        elif g and c and d:
            # Intersection : continuer tout droit
            robot.forward(VITESSE_NORMALE)

        elif not g and not c and not d:
            # Ligne perdue : reculer et chercher
            robot.backward(0.3)
            sleep(0.2)

        sleep(0.01)

try:
    suivre_ligne()
except KeyboardInterrupt:
    robot.stop()
```

### Bras robotique

```python
#!/usr/bin/env python3
"""
bras_robotique.py - Contrôle d'un bras robotique 4 axes
"""

from gpiozero import AngularServo
from gpiozero.pins.pigpio import PiGPIOFactory
from time import sleep

# Utiliser pigpio pour PWM précis
factory = PiGPIOFactory()

# Servos du bras
base = AngularServo(17, min_angle=-90, max_angle=90, pin_factory=factory)
epaule = AngularServo(27, min_angle=0, max_angle=180, pin_factory=factory)
coude = AngularServo(22, min_angle=0, max_angle=180, pin_factory=factory)
pince = AngularServo(23, min_angle=0, max_angle=90, pin_factory=factory)

class BrasRobotique:
    def __init__(self):
        self.position_actuelle = {
            'base': 0,
            'epaule': 90,
            'coude': 90,
            'pince': 45
        }
        self.aller_position(self.position_actuelle)

    def mouvement_lisse(self, servo, angle_depart, angle_arrivee, duree=1):
        """Mouvement progressif d'un servo"""
        steps = 50
        delta = (angle_arrivee - angle_depart) / steps

        for i in range(steps):
            servo.angle = angle_depart + delta * i
            sleep(duree / steps)

        servo.angle = angle_arrivee

    def aller_position(self, position, duree=1):
        """Déplace tous les servos vers une position"""
        # Mouvements parallèles (simplifié : séquentiels)
        if 'base' in position:
            self.mouvement_lisse(base, self.position_actuelle['base'],
                               position['base'], duree/4)
            self.position_actuelle['base'] = position['base']

        if 'epaule' in position:
            self.mouvement_lisse(epaule, self.position_actuelle['epaule'],
                               position['epaule'], duree/4)
            self.position_actuelle['epaule'] = position['epaule']

        if 'coude' in position:
            self.mouvement_lisse(coude, self.position_actuelle['coude'],
                               position['coude'], duree/4)
            self.position_actuelle['coude'] = position['coude']

        if 'pince' in position:
            self.mouvement_lisse(pince, self.position_actuelle['pince'],
                               position['pince'], duree/4)
            self.position_actuelle['pince'] = position['pince']

    def ouvrir_pince(self):
        self.aller_position({'pince': 90}, 0.5)

    def fermer_pince(self):
        self.aller_position({'pince': 20}, 0.5)

    def position_repos(self):
        self.aller_position({
            'base': 0,
            'epaule': 90,
            'coude': 90,
            'pince': 45
        }, 2)

    def sequence_pick_and_place(self, angle_base):
        """Séquence de prise et dépôt"""
        # Rotation vers l'objet
        self.aller_position({'base': angle_base}, 1)

        # Descendre
        self.aller_position({'epaule': 45, 'coude': 135}, 1)

        # Fermer pince
        self.fermer_pince()
        sleep(0.5)

        # Lever
        self.aller_position({'epaule': 90, 'coude': 90}, 1)

        # Rotation vers dépôt
        self.aller_position({'base': -angle_base}, 1)

        # Descendre
        self.aller_position({'epaule': 45, 'coude': 135}, 1)

        # Ouvrir pince
        self.ouvrir_pince()
        sleep(0.5)

        # Retour repos
        self.position_repos()

# Utilisation
bras = BrasRobotique()
bras.sequence_pick_and_place(45)
```

---

## 3. Machine Learning sur Pi

### TensorFlow Lite

```bash
# Installation
pip3 install tflite-runtime
```

### Classification d'images

```python
#!/usr/bin/env python3
"""
classification_image.py - Classification d'images avec TensorFlow Lite
"""

import numpy as np
from PIL import Image
import tflite_runtime.interpreter as tflite
from picamera2 import Picamera2
import cv2

# Charger le modèle (télécharger depuis TensorFlow Hub)
MODEL_PATH = "mobilenet_v2.tflite"
LABELS_PATH = "labels.txt"

# Charger les labels
with open(LABELS_PATH, 'r') as f:
    labels = [line.strip() for line in f.readlines()]

# Initialiser l'interpréteur
interpreter = tflite.Interpreter(model_path=MODEL_PATH)
interpreter.allocate_tensors()

input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()

# Dimensions attendues
input_shape = input_details[0]['shape']
height, width = input_shape[1], input_shape[2]

def pretraiter_image(image):
    """Prépare l'image pour le modèle"""
    image = image.resize((width, height))
    image = np.array(image, dtype=np.float32)
    image = np.expand_dims(image, axis=0)
    image = (image - 127.5) / 127.5  # Normalisation
    return image

def classifier(image):
    """Classifie une image"""
    input_data = pretraiter_image(image)
    interpreter.set_tensor(input_details[0]['index'], input_data)
    interpreter.invoke()

    output_data = interpreter.get_tensor(output_details[0]['index'])
    predictions = np.squeeze(output_data)

    # Top 5 prédictions
    top_indices = predictions.argsort()[-5:][::-1]
    results = [(labels[i], predictions[i]) for i in top_indices]

    return results

# Capture et classification en temps réel
picam2 = Picamera2()
config = picam2.create_preview_configuration(main={"size": (640, 480)})
picam2.configure(config)
picam2.start()

print("Classification en temps réel. 'q' pour quitter.")

while True:
    frame = picam2.capture_array()
    image = Image.fromarray(frame)

    # Classifier
    resultats = classifier(image)

    # Afficher les résultats
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)
    y = 30
    for label, score in resultats[:3]:
        text = f"{label}: {score*100:.1f}%"
        cv2.putText(frame_bgr, text, (10, y),
                   cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
        y += 30

    cv2.imshow("Classification", frame_bgr)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cv2.destroyAllWindows()
picam2.stop()
```

### Détection d'objets

```python
#!/usr/bin/env python3
"""
detection_objets.py - Détection d'objets avec TensorFlow Lite
"""

import numpy as np
import cv2
from PIL import Image
import tflite_runtime.interpreter as tflite
from picamera2 import Picamera2

# Modèle SSD MobileNet (télécharger depuis TF Hub)
MODEL_PATH = "ssd_mobilenet.tflite"
LABELS_PATH = "coco_labels.txt"

with open(LABELS_PATH, 'r') as f:
    labels = [line.strip() for line in f.readlines()]

interpreter = tflite.Interpreter(model_path=MODEL_PATH)
interpreter.allocate_tensors()

input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()

def detecter_objets(image, seuil=0.5):
    """Détecte les objets dans une image"""
    # Préparer l'image
    input_shape = input_details[0]['shape']
    img = image.resize((input_shape[2], input_shape[1]))
    input_data = np.expand_dims(np.array(img, dtype=np.uint8), axis=0)

    # Inférence
    interpreter.set_tensor(input_details[0]['index'], input_data)
    interpreter.invoke()

    # Récupérer les résultats
    boxes = interpreter.get_tensor(output_details[0]['index'])[0]
    classes = interpreter.get_tensor(output_details[1]['index'])[0]
    scores = interpreter.get_tensor(output_details[2]['index'])[0]

    detections = []
    for i in range(len(scores)):
        if scores[i] > seuil:
            detections.append({
                'label': labels[int(classes[i])],
                'score': scores[i],
                'box': boxes[i]
            })

    return detections

def dessiner_detections(frame, detections):
    """Dessine les boîtes de détection"""
    h, w = frame.shape[:2]

    for det in detections:
        box = det['box']
        ymin, xmin, ymax, xmax = box

        # Convertir en pixels
        left = int(xmin * w)
        top = int(ymin * h)
        right = int(xmax * w)
        bottom = int(ymax * h)

        # Dessiner
        cv2.rectangle(frame, (left, top), (right, bottom), (0, 255, 0), 2)
        label = f"{det['label']}: {det['score']*100:.0f}%"
        cv2.putText(frame, label, (left, top - 10),
                   cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

    return frame

# Caméra
picam2 = Picamera2()
config = picam2.create_preview_configuration(main={"size": (640, 480)})
picam2.configure(config)
picam2.start()

print("Détection d'objets en cours...")

while True:
    frame = picam2.capture_array()
    image = Image.fromarray(frame)

    detections = detecter_objets(image)

    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)
    frame_annote = dessiner_detections(frame_bgr, detections)

    cv2.imshow("Detection", frame_annote)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cv2.destroyAllWindows()
picam2.stop()
```

---

## 4. Cluster de Raspberry Pi

### Architecture du cluster

```
            ┌─────────────────┐
            │   Pi Master     │
            │  (192.168.1.100)│
            └────────┬────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
   ┌────┴────┐  ┌────┴────┐  ┌────┴────┐
   │ Worker1 │  │ Worker2 │  │ Worker3 │
   │  .101   │  │  .102   │  │  .103   │
   └─────────┘  └─────────┘  └─────────┘
```

### Configuration SSH sans mot de passe

```bash
# Sur le master, générer une clé SSH
ssh-keygen -t rsa -b 4096

# Copier la clé vers les workers
ssh-copy-id pi@192.168.1.101
ssh-copy-id pi@192.168.1.102
ssh-copy-id pi@192.168.1.103
```

### Script de déploiement parallèle

```python
#!/usr/bin/env python3
"""
cluster_deploy.py - Déploiement sur cluster
"""

import paramiko
import threading
from concurrent.futures import ThreadPoolExecutor

WORKERS = [
    {'host': '192.168.1.101', 'user': 'pi'},
    {'host': '192.168.1.102', 'user': 'pi'},
    {'host': '192.168.1.103', 'user': 'pi'},
]

def executer_commande(worker, commande):
    """Exécute une commande sur un worker"""
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())

    try:
        ssh.connect(worker['host'], username=worker['user'])
        stdin, stdout, stderr = ssh.exec_command(commande)
        sortie = stdout.read().decode()
        erreurs = stderr.read().decode()

        return {
            'host': worker['host'],
            'output': sortie,
            'errors': erreurs
        }
    except Exception as e:
        return {
            'host': worker['host'],
            'error': str(e)
        }
    finally:
        ssh.close()

def deployer_sur_cluster(commande):
    """Exécute une commande sur tous les workers en parallèle"""
    with ThreadPoolExecutor(max_workers=len(WORKERS)) as executor:
        futures = {
            executor.submit(executer_commande, w, commande): w
            for w in WORKERS
        }

        resultats = []
        for future in futures:
            resultats.append(future.result())

    return resultats

def synchroniser_fichiers(chemin_local, chemin_distant):
    """Synchronise un fichier vers tous les workers"""
    for worker in WORKERS:
        commande = f"rsync -avz {chemin_local} {worker['user']}@{worker['host']}:{chemin_distant}"
        import subprocess
        subprocess.run(commande, shell=True)

# Exemple : mettre à jour tous les workers
print("Mise à jour du cluster...")
resultats = deployer_sur_cluster("sudo apt update && sudo apt upgrade -y")

for r in resultats:
    print(f"\n{r['host']}:")
    if 'error' in r:
        print(f"  Erreur: {r['error']}")
    else:
        print(f"  Sortie: {r['output'][:200]}...")
```

### Calcul distribué avec MPI

```bash
# Installer MPI
sudo apt install mpich python3-mpi4py
```

```python
#!/usr/bin/env python3
"""
mpi_calcul.py - Calcul distribué avec MPI
Exécuter avec : mpirun -np 4 -hostfile hosts.txt python3 mpi_calcul.py
"""

from mpi4py import MPI
import numpy as np

comm = MPI.COMM_WORLD
rank = comm.Get_rank()
size = comm.Get_size()

# Tâche : calculer la somme des carrés de 1 à N
N = 1000000

# Diviser le travail
portion = N // size
debut = rank * portion
fin = debut + portion if rank < size - 1 else N

# Calcul local
somme_locale = sum(i**2 for i in range(debut, fin))
print(f"Rank {rank}: somme de {debut} à {fin} = {somme_locale}")

# Réduction : collecter et sommer sur rank 0
somme_totale = comm.reduce(somme_locale, op=MPI.SUM, root=0)

if rank == 0:
    print(f"\nSomme totale des carrés de 1 à {N}: {somme_totale}")

    # Vérification
    verification = sum(i**2 for i in range(N))
    print(f"Vérification: {verification}")
```

---

## 5. Serveur multimédia

### Plex Media Server

```bash
# Ajouter le dépôt Plex
curl https://downloads.plex.tv/plex-keys/PlexSign.key | sudo apt-key add -
echo deb https://downloads.plex.tv/repo/deb public main | sudo tee /etc/apt/sources.list.d/plexmediaserver.list

# Installer
sudo apt update
sudo apt install plexmediaserver

# Accéder via http://raspberrypi.local:32400/web
```

### Jellyfin (alternative open source)

```bash
# Installer Jellyfin
curl https://repo.jellyfin.org/install-debuntu.sh | sudo bash

# Accéder via http://raspberrypi.local:8096
```

### Serveur audio avec Mopidy

```bash
# Installer Mopidy
sudo apt install mopidy mopidy-spotify mopidy-local

# Configuration
sudo nano /etc/mopidy/mopidy.conf
```

```ini
[audio]
output = autoaudiosink

[local]
media_dir = /home/pi/Music

[http]
enabled = true
hostname = 0.0.0.0
port = 6680

[mpd]
enabled = true
hostname = 0.0.0.0
port = 6600
```

```bash
# Démarrer
sudo systemctl enable mopidy
sudo systemctl start mopidy
```

---

## 6. NAS (Network Attached Storage)

### Configuration avec OpenMediaVault

```bash
# Télécharger le script d'installation
wget -O - https://github.com/OpenMediaVault-Plugin-Developers/installScript/raw/master/install | sudo bash
```

### NAS simple avec Samba

```bash
# Monter le disque USB
sudo mkdir /media/nas
sudo mount /dev/sda1 /media/nas

# Montage automatique
sudo nano /etc/fstab
# Ajouter :
# /dev/sda1 /media/nas ext4 defaults,nofail 0 2

# Configurer Samba
sudo nano /etc/samba/smb.conf
```

```ini
[nas]
path = /media/nas
browseable = yes
writeable = yes
guest ok = yes
create mask = 0777
directory mask = 0777
```

```bash
sudo systemctl restart smbd
```

### Synchronisation avec rsync

```python
#!/usr/bin/env python3
"""
backup_nas.py - Sauvegarde automatique vers NAS
"""

import subprocess
import schedule
import time
from datetime import datetime

SOURCE = "/home/pi/documents/"
DESTINATION = "/media/nas/backups/"
LOG_FILE = "/var/log/backup.log"

def sauvegarder():
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    cmd = [
        "rsync",
        "-avz",
        "--delete",
        "--backup",
        f"--backup-dir=../old/{timestamp}",
        SOURCE,
        DESTINATION
    ]

    try:
        result = subprocess.run(cmd, capture_output=True, text=True)

        with open(LOG_FILE, 'a') as f:
            f.write(f"{timestamp}: Sauvegarde {'réussie' if result.returncode == 0 else 'échouée'}\n")

        print(f"Sauvegarde terminée : {result.returncode}")

    except Exception as e:
        print(f"Erreur: {e}")

# Programmer la sauvegarde
schedule.every().day.at("02:00").do(sauvegarder)

print("Service de sauvegarde démarré")
while True:
    schedule.run_pending()
    time.sleep(60)
```

---

## 7. Console de jeux rétro

### Installation de RetroPie

```bash
# Télécharger le script
cd ~
git clone --depth=1 https://github.com/RetroPie/RetroPie-Setup.git

# Lancer l'installation
cd RetroPie-Setup
sudo ./retropie_setup.sh
```

### Émulateurs supportés

| Système | Émulateur |
|---------|-----------|
| NES | lr-fceumm |
| SNES | lr-snes9x |
| Game Boy | lr-gambatte |
| PlayStation | lr-pcsx-rearmed |
| N64 | mupen64plus |
| MAME (arcade) | lr-mame2003 |

### Configuration des manettes

```bash
# Configurer une manette USB/Bluetooth
# Menu EmulationStation → Configure Input

# Ou via ligne de commande
sudo ~/RetroPie-Setup/retropie_setup.sh
# → Configuration → Bluetooth
```

### Thèmes personnalisés

```bash
# Installer des thèmes
cd /etc/emulationstation/themes/
sudo git clone https://github.com/RetroPie/es-theme-carbon.git
```

---

## 8. Station météo professionnelle

### Architecture complète

```python
#!/usr/bin/env python3
"""
station_meteo_pro.py - Station météo avec dashboard web
"""

from flask import Flask, render_template, jsonify
from flask_socketio import SocketIO
import sqlite3
import board
import adafruit_bmp280
import adafruit_dht
from gpiozero import MCP3008
import threading
import time
from datetime import datetime, timedelta
import json

app = Flask(__name__)
socketio = SocketIO(app)

# Capteurs
i2c = board.I2C()
bmp280 = adafruit_bmp280.Adafruit_BMP280_I2C(i2c)
dht = adafruit_dht.DHT22(board.D4)
ldr = MCP3008(channel=0)  # Luminosité
rain = MCP3008(channel=1)  # Capteur de pluie

# Base de données
DB_PATH = 'meteo.db'

def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute('''
        CREATE TABLE IF NOT EXISTS mesures (
            id INTEGER PRIMARY KEY,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            temperature REAL,
            humidite REAL,
            pression REAL,
            luminosite REAL,
            pluie REAL
        )
    ''')
    conn.commit()
    conn.close()

def lire_capteurs():
    """Lit tous les capteurs"""
    donnees = {
        'timestamp': datetime.now().isoformat(),
        'pression': round(bmp280.pressure, 1),
        'luminosite': round(ldr.value * 100, 1),
        'pluie': round((1 - rain.value) * 100, 1)
    }

    try:
        donnees['temperature'] = round(dht.temperature, 1)
        donnees['humidite'] = round(dht.humidity, 1)
    except:
        donnees['temperature'] = None
        donnees['humidite'] = None

    return donnees

def sauvegarder_mesure(donnees):
    conn = sqlite3.connect(DB_PATH)
    conn.execute('''
        INSERT INTO mesures (temperature, humidite, pression, luminosite, pluie)
        VALUES (?, ?, ?, ?, ?)
    ''', (donnees.get('temperature'), donnees.get('humidite'),
          donnees['pression'], donnees['luminosite'], donnees['pluie']))
    conn.commit()
    conn.close()

def calculer_tendances():
    """Calcule les tendances sur les dernières heures"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    # Données des 3 dernières heures
    rows = conn.execute('''
        SELECT * FROM mesures
        WHERE timestamp > datetime('now', '-3 hours')
        ORDER BY timestamp
    ''').fetchall()
    conn.close()

    if len(rows) < 2:
        return {}

    premiere = dict(rows[0])
    derniere = dict(rows[-1])

    tendances = {}
    for cle in ['temperature', 'pression', 'humidite']:
        if premiere[cle] and derniere[cle]:
            diff = derniere[cle] - premiere[cle]
            if diff > 0.5:
                tendances[cle] = 'hausse'
            elif diff < -0.5:
                tendances[cle] = 'baisse'
            else:
                tendances[cle] = 'stable'

    return tendances

def previsions_simples(donnees, tendances):
    """Prévisions météo basiques"""
    prevision = "Temps stable"

    pression = donnees['pression']
    tendance_pression = tendances.get('pression', 'stable')

    if pression < 1000 and tendance_pression == 'baisse':
        prevision = "Risque de pluie"
    elif pression > 1020 and tendance_pression == 'hausse':
        prevision = "Beau temps prévu"
    elif donnees['pluie'] > 50:
        prevision = "Pluie détectée"

    return prevision

def thread_capteurs():
    while True:
        donnees = lire_capteurs()
        sauvegarder_mesure(donnees)

        tendances = calculer_tendances()
        prevision = previsions_simples(donnees, tendances)

        donnees['tendances'] = tendances
        donnees['prevision'] = prevision

        socketio.emit('meteo', donnees)
        time.sleep(60)

@app.route('/')
def index():
    return render_template('meteo.html')

@app.route('/api/actuel')
def api_actuel():
    return jsonify(lire_capteurs())

@app.route('/api/historique')
def api_historique():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    rows = conn.execute('''
        SELECT * FROM mesures
        WHERE timestamp > datetime('now', '-24 hours')
        ORDER BY timestamp
    ''').fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])

if __name__ == '__main__':
    init_db()
    threading.Thread(target=thread_capteurs, daemon=True).start()
    socketio.run(app, host='0.0.0.0', port=5000)
```

---

## 9. Système de surveillance complet

### NVR (Network Video Recorder)

```python
#!/usr/bin/env python3
"""
nvr.py - Système d'enregistrement vidéo réseau
"""

from flask import Flask, Response, render_template, jsonify
from picamera2 import Picamera2
from picamera2.encoders import H264Encoder
from datetime import datetime
import cv2
import os
import threading
import time

app = Flask(__name__)

# Configuration
DOSSIER_ENREGISTREMENTS = "/home/pi/surveillance"
os.makedirs(DOSSIER_ENREGISTREMENTS, exist_ok=True)

class CameraSurveillance:
    def __init__(self):
        self.picam2 = Picamera2()
        self.config = self.picam2.create_video_configuration(
            main={"size": (1280, 720)}
        )
        self.picam2.configure(self.config)
        self.picam2.start()

        self.enregistrement_actif = False
        self.detection_mouvement = True

        # Détection de mouvement
        self.fgbg = cv2.createBackgroundSubtractorMOG2()

    def capturer_frame(self):
        return self.picam2.capture_array()

    def detecter_mouvement(self, frame):
        gray = cv2.cvtColor(frame, cv2.COLOR_RGB2GRAY)
        fgmask = self.fgbg.apply(gray)
        return cv2.countNonZero(fgmask) > 5000

    def generer_stream(self):
        while True:
            frame = self.capturer_frame()
            mouvement = self.detecter_mouvement(frame)

            if mouvement and not self.enregistrement_actif:
                self.demarrer_enregistrement()

            frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

            # Ajouter timestamp
            cv2.putText(frame_bgr,
                       datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                       (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)

            if mouvement:
                cv2.putText(frame_bgr, "MOUVEMENT", (10, 60),
                           cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)

            _, buffer = cv2.imencode('.jpg', frame_bgr)
            yield (b'--frame\r\n'
                   b'Content-Type: image/jpeg\r\n\r\n' + buffer.tobytes() + b'\r\n')

            time.sleep(0.033)  # ~30 fps

    def demarrer_enregistrement(self):
        if self.enregistrement_actif:
            return

        self.enregistrement_actif = True
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{DOSSIER_ENREGISTREMENTS}/alert_{timestamp}.h264"

        threading.Thread(
            target=self._enregistrer,
            args=(filename, 30),  # 30 secondes
            daemon=True
        ).start()

    def _enregistrer(self, filename, duree):
        encoder = H264Encoder()
        self.picam2.start_recording(encoder, filename)
        time.sleep(duree)
        self.picam2.stop_recording()
        self.enregistrement_actif = False
        print(f"Enregistrement sauvegardé: {filename}")

camera = CameraSurveillance()

@app.route('/')
def index():
    return render_template('surveillance.html')

@app.route('/video_feed')
def video_feed():
    return Response(
        camera.generer_stream(),
        mimetype='multipart/x-mixed-replace; boundary=frame'
    )

@app.route('/api/enregistrements')
def api_enregistrements():
    fichiers = os.listdir(DOSSIER_ENREGISTREMENTS)
    fichiers.sort(reverse=True)
    return jsonify(fichiers[:50])

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, threaded=True)
```

---

## 10. Drone et véhicules autonomes

### Contrôleur de vol basique

```python
#!/usr/bin/env python3
"""
drone_controller.py - Interface de contrôle pour drone
(Nécessite contrôleur de vol compatible - ex: Naze32, Pixhawk)
"""

import serial
import struct
import time

class MSPController:
    """Contrôleur MSP (MultiWii Serial Protocol)"""

    def __init__(self, port='/dev/ttyUSB0', baudrate=115200):
        self.serial = serial.Serial(port, baudrate, timeout=1)
        self.channels = [1500, 1500, 1000, 1500, 1000, 1000, 1000, 1000]
        # [roll, pitch, throttle, yaw, aux1, aux2, aux3, aux4]

    def envoyer_rc(self):
        """Envoie les commandes RC via MSP"""
        data = struct.pack('<8H', *self.channels)
        self._envoyer_msp(200, data)  # MSP_SET_RAW_RC

    def _envoyer_msp(self, code, data=b''):
        """Envoie une commande MSP"""
        size = len(data)
        checksum = size ^ code
        for b in data:
            checksum ^= b

        message = b'$M<' + bytes([size, code]) + data + bytes([checksum])
        self.serial.write(message)

    def armer(self):
        """Arme les moteurs"""
        self.channels[4] = 2000  # AUX1 haut
        for _ in range(100):
            self.envoyer_rc()
            time.sleep(0.02)
        print("Moteurs armés")

    def desarmer(self):
        """Désarme les moteurs"""
        self.channels[4] = 1000
        self.channels[2] = 1000  # Throttle bas
        for _ in range(50):
            self.envoyer_rc()
            time.sleep(0.02)
        print("Moteurs désarmés")

    def decoller(self, altitude_cible=1.5):
        """Décollage basique"""
        print("Décollage...")
        self.channels[2] = 1300  # Throttle modéré
        for _ in range(100):
            self.envoyer_rc()
            time.sleep(0.02)

    def atterrir(self):
        """Atterrissage"""
        print("Atterrissage...")
        for throttle in range(1300, 1000, -5):
            self.channels[2] = throttle
            self.envoyer_rc()
            time.sleep(0.05)
        self.desarmer()

    def definir_attitude(self, roll=0, pitch=0, yaw=0, throttle=0):
        """Définit l'attitude du drone (-500 à 500)"""
        self.channels[0] = 1500 + roll
        self.channels[1] = 1500 + pitch
        self.channels[3] = 1500 + yaw
        self.channels[2] = 1000 + throttle

# Utilisation avec précaution !
# controller = MSPController()
# controller.armer()
# time.sleep(2)
# controller.decoller()
# time.sleep(5)
# controller.atterrir()
```

---

## 11. Projets complets guidés

### Projet final : Système domotique intégré

Ce projet combine toutes les compétences acquises :

1. **Capteurs** : température, humidité, mouvement, lumière
2. **Actionneurs** : LEDs, relais, servos
3. **Interfaces** : Web dashboard, API REST, MQTT
4. **Automatisation** : règles, scénarios, planification
5. **Notifications** : email, Telegram, push
6. **Sécurité** : authentification, chiffrement

Structure du projet :
```
domotique/
├── app/
│   ├── __init__.py
│   ├── capteurs.py
│   ├── actionneurs.py
│   ├── automatisation.py
│   ├── notifications.py
│   └── api.py
├── templates/
│   └── dashboard.html
├── static/
│   ├── css/
│   └── js/
├── config.json
├── requirements.txt
└── main.py
```

### Checklist de développement

- [ ] Définir les besoins et composants
- [ ] Concevoir l'architecture
- [ ] Câbler le matériel
- [ ] Développer les modules capteurs
- [ ] Développer les modules actionneurs
- [ ] Créer l'API REST
- [ ] Implémenter MQTT
- [ ] Développer le dashboard web
- [ ] Ajouter l'automatisation
- [ ] Configurer les notifications
- [ ] Tests et débogage
- [ ] Documentation
- [ ] Déploiement en production

---

## 12. Ressources et communauté

### Sites officiels

- [Raspberry Pi Foundation](https://www.raspberrypi.org/)
- [Documentation officielle](https://www.raspberrypi.org/documentation/)
- [Forums Raspberry Pi](https://forums.raspberrypi.com/)

### Communautés francophones

- [Framboise314](https://www.framboise314.fr/)
- [MCHobby](https://wiki.mchobby.be/)

### Dépôts GitHub utiles

- [Awesome Raspberry Pi](https://github.com/thibmaek/awesome-raspberry-pi)
- [RPi Projects](https://github.com/raspberrypilearning)

### Outils de développement

| Outil | Usage |
|-------|-------|
| VS Code + Remote SSH | Édition à distance |
| PlatformIO | IoT/Embedded |
| Fritzing | Schémas électroniques |
| KiCad | PCB design |

### Certifications et formations

- Raspberry Pi Foundation : Cours gratuits
- Coursera : IoT Specialization
- Udemy : Projets Raspberry Pi

---

## Conclusion

**Félicitations !** Vous avez terminé ce guide complet sur le Raspberry Pi.

Vous maîtrisez maintenant :
- La configuration et l'administration Linux
- La programmation GPIO et les capteurs
- Les protocoles de communication (I2C, SPI, UART)
- La caméra et le traitement d'images
- Les projets réseau et serveurs web
- L'automatisation et l'IoT
- Des projets avancés en robotique et ML

### Prochaines étapes

1. **Consolider** : Refaites les exercices difficiles
2. **Projet personnel** : Lancez-vous dans un projet qui vous passionne
3. **Partager** : Contribuez à la communauté
4. **Explorer** : Découvrez de nouveaux composants et services
5. **Approfondir** : Spécialisez-vous dans un domaine (ML, robotique, domotique)

**Bon courage pour vos projets !** 🍓
