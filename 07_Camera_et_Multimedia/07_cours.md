# Module 7 : Caméra et Multimédia

## Table des matières

1. [Introduction à la caméra Raspberry Pi](#1-introduction-à-la-caméra-raspberry-pi)
2. [Installation et configuration](#2-installation-et-configuration)
3. [Capture d'images avec libcamera](#3-capture-dimages-avec-libcamera)
4. [Capture vidéo](#4-capture-vidéo)
5. [Programmation Python avec Picamera2](#5-programmation-python-avec-picamera2)
6. [Traitement d'images avec OpenCV](#6-traitement-dimages-avec-opencv)
7. [Détection de mouvement](#7-détection-de-mouvement)
8. [Reconnaissance faciale](#8-reconnaissance-faciale)
9. [Streaming vidéo](#9-streaming-vidéo)
10. [Audio sur Raspberry Pi](#10-audio-sur-raspberry-pi)
11. [Projets pratiques](#11-projets-pratiques)
12. [Exercices](#12-exercices)

---

## 1. Introduction à la caméra Raspberry Pi

### Les modules caméra officiels

| Modèle | Résolution | Caractéristiques |
|--------|------------|------------------|
| Camera Module v1 | 5 MP | OmniVision OV5647 |
| Camera Module v2 | 8 MP | Sony IMX219 |
| Camera Module v3 | 12 MP | Sony IMX708, autofocus, HDR |
| HQ Camera | 12.3 MP | Objectifs interchangeables |
| NoIR | Varies | Sans filtre IR (vision nocturne) |

### Connecteur CSI

La caméra se connecte via le port **CSI** (Camera Serial Interface) :

```
        Raspberry Pi
    ┌─────────────────────┐
    │                     │
    │  ┌───────────────┐  │
    │  │  Port CSI     │  │ ← Connecteur ruban
    │  │  (CAMERA)     │  │
    │  └───────┬───────┘  │
    │          │          │
    └──────────┼──────────┘
               │
    ┌──────────┴──────────┐
    │                     │
    │  Nappe flexible     │
    │  (15 broches)       │
    │                     │
    └──────────┬──────────┘
               │
    ┌──────────┴──────────┐
    │   Module Caméra     │
    │   ┌─────────────┐   │
    │   │   Capteur   │   │
    │   └─────────────┘   │
    └─────────────────────┘
```

### Installation physique

1. **Éteindre** le Raspberry Pi
2. Localiser le port CSI (entre Ethernet et HDMI)
3. Soulever délicatement le clip de verrouillage
4. Insérer la nappe (contacts vers la carte Ethernet)
5. Rabaisser le clip pour verrouiller
6. Vérifier que la nappe est bien droite

---

## 2. Installation et configuration

### Activer la caméra

```bash
# Via raspi-config
sudo raspi-config
# → Interface Options → Camera → Enable

# Redémarrer
sudo reboot
```

### Vérifier la détection

```bash
# Lister les caméras détectées
libcamera-hello --list-cameras

# Sortie attendue :
# Available cameras
# -----------------
# 0 : imx219 [3280x2464] (/base/soc/i2c0mux/i2c@1/imx219@10)
```

### Tester la caméra

```bash
# Afficher un aperçu pendant 5 secondes
libcamera-hello -t 5000
```

### Logiciel libcamera (nouveau standard)

Depuis Raspberry Pi OS Bullseye, **libcamera** remplace l'ancien `raspistill`/`raspivid` :

| Ancien (legacy) | Nouveau (libcamera) |
|-----------------|---------------------|
| `raspistill` | `libcamera-still` |
| `raspivid` | `libcamera-vid` |
| `raspiyuv` | `libcamera-raw` |

### Mode legacy (ancien système)

Si vous avez besoin de l'ancien système :

```bash
# Éditer config.txt
sudo nano /boot/config.txt

# Ajouter à la fin
start_x=1
gpu_mem=128

# Et dans raspi-config
# → Interface Options → Legacy Camera → Enable

sudo reboot
```

---

## 3. Capture d'images avec libcamera

### Capture basique

```bash
# Capturer une image JPEG
libcamera-still -o photo.jpg

# Avec aperçu de 3 secondes avant capture
libcamera-still -t 3000 -o photo.jpg

# Sans aperçu (headless)
libcamera-still -n -o photo.jpg
```

### Options de résolution

```bash
# Résolution spécifique
libcamera-still --width 1920 --height 1080 -o photo_hd.jpg

# Résolution maximale
libcamera-still --width 3280 --height 2464 -o photo_full.jpg

# Format carré
libcamera-still --width 1080 --height 1080 -o photo_carre.jpg
```

### Qualité et format

```bash
# Qualité JPEG (0-100)
libcamera-still -q 95 -o haute_qualite.jpg

# Format PNG (sans perte)
libcamera-still -e png -o photo.png

# Format BMP
libcamera-still -e bmp -o photo.bmp

# RAW + JPEG
libcamera-still -r -o photo.jpg
# Génère : photo.jpg et photo.dng (RAW)
```

### Effets et ajustements

```bash
# Rotation (0, 90, 180, 270)
libcamera-still --rotation 180 -o photo.jpg

# Miroir horizontal
libcamera-still --hflip -o photo.jpg

# Miroir vertical
libcamera-still --vflip -o photo.jpg

# Luminosité (-1.0 à 1.0)
libcamera-still --brightness 0.2 -o photo.jpg

# Contraste (0.0 à 2.0)
libcamera-still --contrast 1.2 -o photo.jpg

# Saturation (0.0 à 2.0)
libcamera-still --saturation 1.5 -o photo.jpg

# Netteté (0.0 à 2.0)
libcamera-still --sharpness 1.5 -o photo.jpg
```

### Mode exposition

```bash
# Exposition automatique (défaut)
libcamera-still --exposure normal -o photo.jpg

# Exposition courte
libcamera-still --exposure short -o photo.jpg

# Exposition longue
libcamera-still --exposure long -o photo.jpg

# ISO manuel
libcamera-still --gain 2.0 -o photo.jpg

# Temps d'exposition manuel (microsecondes)
libcamera-still --shutter 100000 -o photo.jpg  # 100ms
```

### Balance des blancs

```bash
# Auto (défaut)
libcamera-still --awb auto -o photo.jpg

# Tungstène
libcamera-still --awb tungsten -o photo.jpg

# Fluorescent
libcamera-still --awb fluorescent -o photo.jpg

# Incandescent
libcamera-still --awb incandescent -o photo.jpg

# Lumière du jour
libcamera-still --awb daylight -o photo.jpg

# Nuageux
libcamera-still --awb cloudy -o photo.jpg
```

### Timelapse

```bash
# Capturer une image toutes les 10 secondes, 100 images
libcamera-still -t 1000000 --timelapse 10000 -o img%04d.jpg

# %04d = numéro sur 4 chiffres : img0001.jpg, img0002.jpg...
```

---

## 4. Capture vidéo

### Enregistrement basique

```bash
# Enregistrer 10 secondes de vidéo
libcamera-vid -t 10000 -o video.h264

# Sans limite de temps (Ctrl+C pour arrêter)
libcamera-vid -t 0 -o video.h264
```

### Résolution et framerate

```bash
# Full HD 30 fps
libcamera-vid --width 1920 --height 1080 --framerate 30 -o video.h264

# 720p 60 fps
libcamera-vid --width 1280 --height 720 --framerate 60 -o video.h264

# 4K (si supporté)
libcamera-vid --width 3840 --height 2160 --framerate 15 -o video.h264
```

### Bitrate et qualité

```bash
# Bitrate en bits/seconde
libcamera-vid --bitrate 10000000 -o video.h264  # 10 Mbps

# Qualité constante (CQP)
libcamera-vid --quality 25 -o video.h264
```

### Conversion en MP4

```bash
# Installer ffmpeg
sudo apt install ffmpeg

# Convertir H264 en MP4
ffmpeg -i video.h264 -c copy video.mp4

# Ou en une commande
libcamera-vid -t 10000 -o - | ffmpeg -i - -c copy video.mp4
```

### Enregistrement avec audio

```bash
# Enregistrer vidéo + audio (nécessite microphone USB)
libcamera-vid -t 10000 -o video.h264 &
arecord -D plughw:1,0 -f cd audio.wav &
sleep 10
killall libcamera-vid arecord

# Combiner avec ffmpeg
ffmpeg -i video.h264 -i audio.wav -c:v copy -c:a aac output.mp4
```

---

## 5. Programmation Python avec Picamera2

### Installation

```bash
sudo apt update
sudo apt install python3-picamera2
```

### Capture d'image basique

```python
#!/usr/bin/env python3
"""
capture_basique.py - Capture d'image simple
"""

from picamera2 import Picamera2
import time

# Initialiser la caméra
picam2 = Picamera2()

# Configuration pour capture d'image
config = picam2.create_still_configuration()
picam2.configure(config)

# Démarrer la caméra
picam2.start()
time.sleep(2)  # Laisser le temps à la caméra de s'ajuster

# Capturer
picam2.capture_file("photo.jpg")
print("Photo capturée : photo.jpg")

# Arrêter
picam2.stop()
```

### Aperçu en direct

```python
#!/usr/bin/env python3
"""
apercu.py - Afficher l'aperçu de la caméra
"""

from picamera2 import Picamera2, Preview
import time

picam2 = Picamera2()

# Configuration avec aperçu
config = picam2.create_preview_configuration()
picam2.configure(config)

# Démarrer l'aperçu
picam2.start_preview(Preview.QTGL)  # ou Preview.DRM pour console
picam2.start()

# Afficher pendant 10 secondes
time.sleep(10)

picam2.stop()
```

### Capture avec paramètres

```python
#!/usr/bin/env python3
"""
capture_avancee.py - Capture avec paramètres personnalisés
"""

from picamera2 import Picamera2
from libcamera import controls
import time

picam2 = Picamera2()

# Configuration haute résolution
config = picam2.create_still_configuration(
    main={"size": (3280, 2464)},  # Résolution max
    lores={"size": (640, 480)},    # Basse résolution pour aperçu
    display="lores"
)
picam2.configure(config)

# Démarrer
picam2.start()
time.sleep(2)

# Ajuster les paramètres
picam2.set_controls({
    "Brightness": 0.1,
    "Contrast": 1.2,
    "Saturation": 1.0,
    "ExposureTime": 50000,  # 50ms
    "AnalogueGain": 1.5
})

time.sleep(1)

# Capturer
picam2.capture_file("photo_parametres.jpg")

picam2.stop()
```

### Capture en boucle

```python
#!/usr/bin/env python3
"""
timelapse.py - Timelapse en Python
"""

from picamera2 import Picamera2
import time
from datetime import datetime

picam2 = Picamera2()
config = picam2.create_still_configuration()
picam2.configure(config)
picam2.start()

print("Timelapse démarré. Ctrl+C pour arrêter.")

compteur = 0
try:
    while True:
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"timelapse_{compteur:04d}_{timestamp}.jpg"

        picam2.capture_file(filename)
        print(f"Capturé : {filename}")

        compteur += 1
        time.sleep(10)  # Une photo toutes les 10 secondes

except KeyboardInterrupt:
    print(f"\nTimelapse terminé. {compteur} photos capturées.")

picam2.stop()
```

### Enregistrement vidéo

```python
#!/usr/bin/env python3
"""
enregistrement_video.py - Enregistrer une vidéo
"""

from picamera2 import Picamera2
from picamera2.encoders import H264Encoder
from picamera2.outputs import FfmpegOutput
import time

picam2 = Picamera2()

# Configuration vidéo
config = picam2.create_video_configuration(
    main={"size": (1920, 1080)},
    controls={"FrameRate": 30}
)
picam2.configure(config)

# Encoder H264
encoder = H264Encoder(bitrate=10000000)

# Sortie directe en MP4
output = FfmpegOutput("video.mp4")

# Démarrer l'enregistrement
picam2.start_recording(encoder, output)
print("Enregistrement en cours...")

time.sleep(10)  # 10 secondes

# Arrêter
picam2.stop_recording()
print("Vidéo enregistrée : video.mp4")
```

### Capturer dans un tableau NumPy

```python
#!/usr/bin/env python3
"""
capture_numpy.py - Capture vers tableau NumPy pour traitement
"""

from picamera2 import Picamera2
import numpy as np
from PIL import Image

picam2 = Picamera2()
config = picam2.create_still_configuration(main={"format": "RGB888"})
picam2.configure(config)
picam2.start()

# Capturer dans un array NumPy
array = picam2.capture_array()

print(f"Shape: {array.shape}")
print(f"Dtype: {array.dtype}")

# Convertir en image PIL
image = Image.fromarray(array)
image.save("from_numpy.jpg")

# Traitement simple : inverser les couleurs
array_inverse = 255 - array
image_inverse = Image.fromarray(array_inverse)
image_inverse.save("inverse.jpg")

picam2.stop()
```

---

## 6. Traitement d'images avec OpenCV

### Installation d'OpenCV

```bash
sudo apt update
sudo apt install python3-opencv
pip3 install opencv-python
```

### Capture avec OpenCV

```python
#!/usr/bin/env python3
"""
opencv_capture.py - Capture avec OpenCV
"""

import cv2
from picamera2 import Picamera2

picam2 = Picamera2()
config = picam2.create_preview_configuration(main={"format": "RGB888"})
picam2.configure(config)
picam2.start()

# Capturer un frame
frame = picam2.capture_array()

# Convertir RGB vers BGR (format OpenCV)
frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

# Sauvegarder
cv2.imwrite("capture_opencv.jpg", frame_bgr)

picam2.stop()
```

### Affichage en temps réel

```python
#!/usr/bin/env python3
"""
opencv_live.py - Affichage vidéo en direct avec OpenCV
"""

import cv2
from picamera2 import Picamera2

picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

print("Appuyez sur 'q' pour quitter, 's' pour capturer")

while True:
    frame = picam2.capture_array()
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

    # Afficher
    cv2.imshow("Camera", frame_bgr)

    key = cv2.waitKey(1) & 0xFF
    if key == ord('q'):
        break
    elif key == ord('s'):
        cv2.imwrite("snapshot.jpg", frame_bgr)
        print("Snapshot sauvegardé !")

cv2.destroyAllWindows()
picam2.stop()
```

### Filtres et effets

```python
#!/usr/bin/env python3
"""
opencv_filtres.py - Application de filtres en temps réel
"""

import cv2
from picamera2 import Picamera2
import numpy as np

picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

filtre_actif = 0
filtres = ["Normal", "Gris", "Flou", "Canny", "Sepia", "Négatif"]

def appliquer_filtre(frame, filtre_id):
    if filtre_id == 0:  # Normal
        return frame
    elif filtre_id == 1:  # Niveaux de gris
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        return cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)
    elif filtre_id == 2:  # Flou
        return cv2.GaussianBlur(frame, (15, 15), 0)
    elif filtre_id == 3:  # Détection de contours (Canny)
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        edges = cv2.Canny(gray, 50, 150)
        return cv2.cvtColor(edges, cv2.COLOR_GRAY2BGR)
    elif filtre_id == 4:  # Sépia
        kernel = np.array([[0.272, 0.534, 0.131],
                           [0.349, 0.686, 0.168],
                           [0.393, 0.769, 0.189]])
        return cv2.transform(frame, kernel)
    elif filtre_id == 5:  # Négatif
        return 255 - frame

print("Filtres disponibles (appuyez sur f pour changer):")
for i, f in enumerate(filtres):
    print(f"  {i}: {f}")
print("Appuyez sur 'q' pour quitter")

while True:
    frame = picam2.capture_array()
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

    # Appliquer le filtre
    frame_filtre = appliquer_filtre(frame_bgr, filtre_actif)

    # Afficher le nom du filtre
    cv2.putText(frame_filtre, filtres[filtre_actif], (10, 30),
                cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)

    cv2.imshow("Filtres", frame_filtre)

    key = cv2.waitKey(1) & 0xFF
    if key == ord('q'):
        break
    elif key == ord('f'):
        filtre_actif = (filtre_actif + 1) % len(filtres)

cv2.destroyAllWindows()
picam2.stop()
```

### Détection de couleur

```python
#!/usr/bin/env python3
"""
detection_couleur.py - Détecter une couleur spécifique
"""

import cv2
from picamera2 import Picamera2
import numpy as np

picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

# Plage de couleur à détecter (exemple : rouge)
# Format HSV
lower_red = np.array([0, 100, 100])
upper_red = np.array([10, 255, 255])

while True:
    frame = picam2.capture_array()
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

    # Convertir en HSV
    hsv = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2HSV)

    # Créer un masque
    mask = cv2.inRange(hsv, lower_red, upper_red)

    # Appliquer le masque
    result = cv2.bitwise_and(frame_bgr, frame_bgr, mask=mask)

    # Trouver les contours
    contours, _ = cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)

    for contour in contours:
        area = cv2.contourArea(contour)
        if area > 500:  # Filtrer les petits contours
            x, y, w, h = cv2.boundingRect(contour)
            cv2.rectangle(frame_bgr, (x, y), (x+w, y+h), (0, 255, 0), 2)
            cv2.putText(frame_bgr, "Rouge detecte", (x, y-10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

    # Afficher
    cv2.imshow("Original", frame_bgr)
    cv2.imshow("Masque", mask)
    cv2.imshow("Resultat", result)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cv2.destroyAllWindows()
picam2.stop()
```

---

## 7. Détection de mouvement

### Méthode par soustraction de fond

```python
#!/usr/bin/env python3
"""
detection_mouvement.py - Détecter le mouvement
"""

import cv2
from picamera2 import Picamera2
import time
from datetime import datetime

picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

# Soustracteur de fond
fgbg = cv2.createBackgroundSubtractorMOG2(
    history=500,
    varThreshold=50,
    detectShadows=False
)

# Seuil de détection
SEUIL_MOUVEMENT = 5000
dernier_mouvement = time.time()

print("Détection de mouvement active. 'q' pour quitter.")

while True:
    frame = picam2.capture_array()
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

    # Appliquer le soustracteur de fond
    fgmask = fgbg.apply(frame_bgr)

    # Nettoyer le masque
    kernel = np.ones((5, 5), np.uint8)
    fgmask = cv2.morphologyEx(fgmask, cv2.MORPH_OPEN, kernel)
    fgmask = cv2.morphologyEx(fgmask, cv2.MORPH_CLOSE, kernel)

    # Compter les pixels en mouvement
    pixels_mouvement = cv2.countNonZero(fgmask)

    # Détecter le mouvement
    if pixels_mouvement > SEUIL_MOUVEMENT:
        if time.time() - dernier_mouvement > 2:  # Éviter les détections multiples
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"mouvement_{timestamp}.jpg"
            cv2.imwrite(filename, frame_bgr)
            print(f"Mouvement détecté ! {filename}")
            dernier_mouvement = time.time()

        cv2.putText(frame_bgr, "MOUVEMENT!", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)

    # Afficher le compteur
    cv2.putText(frame_bgr, f"Pixels: {pixels_mouvement}", (10, 60),
                cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)

    cv2.imshow("Camera", frame_bgr)
    cv2.imshow("Mouvement", fgmask)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cv2.destroyAllWindows()
picam2.stop()
```

### Système de surveillance

```python
#!/usr/bin/env python3
"""
surveillance.py - Système de surveillance complet
"""

import cv2
from picamera2 import Picamera2
from picamera2.encoders import H264Encoder
from picamera2.outputs import FfmpegOutput
import time
from datetime import datetime
import os
import numpy as np

class SystemeSurveillance:
    def __init__(self):
        self.picam2 = Picamera2()
        config = self.picam2.create_preview_configuration(
            main={"format": "RGB888", "size": (640, 480)}
        )
        self.picam2.configure(config)

        self.fgbg = cv2.createBackgroundSubtractorMOG2()
        self.SEUIL = 5000
        self.enregistrement = False
        self.dossier = "surveillance"

        os.makedirs(self.dossier, exist_ok=True)

    def demarrer(self):
        self.picam2.start()
        print("Surveillance démarrée. 'q' pour quitter.")

        while True:
            frame = self.picam2.capture_array()
            frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

            # Détection
            mouvement = self.detecter_mouvement(frame_bgr)

            # Affichage
            self.afficher_statut(frame_bgr, mouvement)
            cv2.imshow("Surveillance", frame_bgr)

            if cv2.waitKey(1) & 0xFF == ord('q'):
                break

        self.arreter()

    def detecter_mouvement(self, frame):
        fgmask = self.fgbg.apply(frame)
        kernel = np.ones((5, 5), np.uint8)
        fgmask = cv2.morphologyEx(fgmask, cv2.MORPH_OPEN, kernel)

        pixels = cv2.countNonZero(fgmask)

        if pixels > self.SEUIL:
            self.sauvegarder_alerte(frame)
            return True
        return False

    def sauvegarder_alerte(self, frame):
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{self.dossier}/alerte_{timestamp}.jpg"
        cv2.imwrite(filename, frame)

        # Log
        with open(f"{self.dossier}/log.txt", "a") as f:
            f.write(f"{timestamp}: Mouvement détecté\n")

    def afficher_statut(self, frame, mouvement):
        timestamp = datetime.now().strftime("%H:%M:%S")
        cv2.putText(frame, timestamp, (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)

        if mouvement:
            cv2.putText(frame, "ALERTE!", (10, 60),
                        cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)
            cv2.rectangle(frame, (0, 0), (640, 480), (0, 0, 255), 4)

    def arreter(self):
        cv2.destroyAllWindows()
        self.picam2.stop()
        print("Surveillance arrêtée.")

if __name__ == "__main__":
    surveillance = SystemeSurveillance()
    surveillance.demarrer()
```

---

## 8. Reconnaissance faciale

### Détection de visages avec Haar Cascades

```python
#!/usr/bin/env python3
"""
detection_visage.py - Détecter les visages
"""

import cv2
from picamera2 import Picamera2

# Charger le classificateur Haar
cascade_path = cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
face_cascade = cv2.CascadeClassifier(cascade_path)

picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

print("Détection de visages. 'q' pour quitter.")

while True:
    frame = picam2.capture_array()
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

    # Convertir en niveaux de gris
    gray = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2GRAY)

    # Détecter les visages
    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.1,
        minNeighbors=5,
        minSize=(30, 30)
    )

    # Dessiner les rectangles
    for (x, y, w, h) in faces:
        cv2.rectangle(frame_bgr, (x, y), (x+w, y+h), (0, 255, 0), 2)
        cv2.putText(frame_bgr, "Visage", (x, y-10),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

    # Compteur
    cv2.putText(frame_bgr, f"Visages: {len(faces)}", (10, 30),
                cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)

    cv2.imshow("Detection Visages", frame_bgr)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cv2.destroyAllWindows()
picam2.stop()
```

### Reconnaissance faciale avec face_recognition

```bash
# Installation (peut prendre du temps sur Pi)
pip3 install face_recognition
```

```python
#!/usr/bin/env python3
"""
reconnaissance_faciale.py - Reconnaître des visages connus
"""

import cv2
from picamera2 import Picamera2
import face_recognition
import os
import numpy as np

# Dossier contenant les visages connus
DOSSIER_VISAGES = "visages_connus"

def charger_visages_connus():
    """Charge les encodages des visages connus"""
    encodages = []
    noms = []

    if not os.path.exists(DOSSIER_VISAGES):
        os.makedirs(DOSSIER_VISAGES)
        print(f"Placez des images dans {DOSSIER_VISAGES}/")
        return [], []

    for filename in os.listdir(DOSSIER_VISAGES):
        if filename.endswith(('.jpg', '.png')):
            chemin = os.path.join(DOSSIER_VISAGES, filename)
            image = face_recognition.load_image_file(chemin)
            encodage = face_recognition.face_encodings(image)

            if encodage:
                encodages.append(encodage[0])
                noms.append(os.path.splitext(filename)[0])
                print(f"Chargé : {filename}")

    return encodages, noms

# Charger les visages connus
encodages_connus, noms_connus = charger_visages_connus()

picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

print("Reconnaissance faciale active. 'q' pour quitter.")

frame_count = 0

while True:
    frame = picam2.capture_array()

    # Traiter un frame sur 3 pour les performances
    frame_count += 1
    if frame_count % 3 == 0:
        # Réduire pour la vitesse
        small_frame = cv2.resize(frame, (0, 0), fx=0.25, fy=0.25)

        # Trouver les visages
        face_locations = face_recognition.face_locations(small_frame)
        face_encodings = face_recognition.face_encodings(small_frame, face_locations)

        for (top, right, bottom, left), face_encoding in zip(face_locations, face_encodings):
            # Comparer avec les visages connus
            matches = face_recognition.compare_faces(encodages_connus, face_encoding)
            nom = "Inconnu"

            if True in matches:
                index = matches.index(True)
                nom = noms_connus[index]

            # Repositionner les coordonnées
            top *= 4
            right *= 4
            bottom *= 4
            left *= 4

            # Dessiner
            color = (0, 255, 0) if nom != "Inconnu" else (0, 0, 255)
            cv2.rectangle(frame, (left, top), (right, bottom), color, 2)
            cv2.putText(frame, nom, (left, top - 10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.7, color, 2)

    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)
    cv2.imshow("Reconnaissance", frame_bgr)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cv2.destroyAllWindows()
picam2.stop()
```

---

## 9. Streaming vidéo

### Streaming HTTP simple

```python
#!/usr/bin/env python3
"""
streaming_http.py - Streaming vidéo via HTTP
"""

from flask import Flask, Response
from picamera2 import Picamera2
import cv2
import io

app = Flask(__name__)
picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

def generer_frames():
    """Génère les frames JPEG pour le streaming"""
    while True:
        frame = picam2.capture_array()
        frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

        # Encoder en JPEG
        success, buffer = cv2.imencode('.jpg', frame_bgr)
        if not success:
            continue

        frame_bytes = buffer.tobytes()

        # Format multipart pour streaming
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')

@app.route('/')
def index():
    return """
    <html>
    <head><title>Pi Camera Stream</title></head>
    <body>
        <h1>Raspberry Pi Camera</h1>
        <img src="/video_feed" width="640" height="480">
    </body>
    </html>
    """

@app.route('/video_feed')
def video_feed():
    return Response(
        generer_frames(),
        mimetype='multipart/x-mixed-replace; boundary=frame'
    )

if __name__ == '__main__':
    print("Streaming sur http://raspberrypi.local:5000")
    app.run(host='0.0.0.0', port=5000, threaded=True)
```

### Streaming RTSP (plus professionnel)

```bash
# Installer GStreamer
sudo apt install gstreamer1.0-tools gstreamer1.0-rtsp
```

```python
#!/usr/bin/env python3
"""
streaming_rtsp.py - Streaming RTSP avec GStreamer
"""

import subprocess
import signal
import sys

def stream_rtsp():
    """Lance un stream RTSP"""
    cmd = [
        "libcamera-vid",
        "-t", "0",
        "--width", "1280",
        "--height", "720",
        "--framerate", "30",
        "--inline",
        "-o", "-"
    ]

    gst_cmd = [
        "gst-launch-1.0",
        "-v",
        "fdsrc",
        "!",
        "h264parse",
        "!",
        "rtph264pay",
        "config-interval=1",
        "pt=96",
        "!",
        "udpsink",
        "host=0.0.0.0",
        "port=5000"
    ]

    print("Stream RTSP disponible sur rtsp://raspberrypi.local:5000")
    print("Utilisez VLC : vlc rtsp://raspberrypi.local:5000")

    # Créer le pipeline
    p1 = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    p2 = subprocess.Popen(gst_cmd, stdin=p1.stdout)

    def signal_handler(sig, frame):
        p1.terminate()
        p2.terminate()
        sys.exit(0)

    signal.signal(signal.SIGINT, signal_handler)
    p2.wait()

if __name__ == "__main__":
    stream_rtsp()
```

---

## 10. Audio sur Raspberry Pi

### Sortie audio

```bash
# Tester la sortie audio
speaker-test -t sine -f 440 -l 1

# Jouer un fichier audio
aplay fichier.wav

# Avec OMXPlayer (optimisé pour Pi)
omxplayer fichier.mp3

# Avec mpv
mpv fichier.mp3
```

### Entrée audio (microphone USB)

```bash
# Lister les périphériques d'entrée
arecord -l

# Enregistrer 10 secondes
arecord -D plughw:1,0 -d 10 -f cd enregistrement.wav

# Paramètres :
# -D : périphérique
# -d : durée en secondes
# -f cd : qualité CD (44.1kHz, 16bit, stéréo)
```

### Synthèse vocale

```bash
# Installer espeak
sudo apt install espeak

# Parler
espeak "Bonjour, je suis votre Raspberry Pi"

# En français
espeak -v fr "Bonjour, je suis votre Raspberry Pi"
```

### Lecture audio en Python

```python
#!/usr/bin/env python3
"""
audio_python.py - Lecture audio avec Python
"""

import pygame
import time

# Initialiser pygame mixer
pygame.mixer.init()

# Charger et jouer un son
pygame.mixer.music.load("musique.mp3")
pygame.mixer.music.play()

# Attendre la fin
while pygame.mixer.music.get_busy():
    time.sleep(0.1)

# Sons courts (effets)
effet = pygame.mixer.Sound("effet.wav")
effet.play()
time.sleep(1)
```

### Synthèse vocale en Python

```python
#!/usr/bin/env python3
"""
synthese_vocale.py - Text-to-Speech
"""

import pyttsx3

# Initialiser le moteur
engine = pyttsx3.init()

# Configurer
engine.setProperty('rate', 150)    # Vitesse
engine.setProperty('volume', 0.9)  # Volume

# Voix française (si disponible)
voices = engine.getProperty('voices')
for voice in voices:
    if 'french' in voice.name.lower():
        engine.setProperty('voice', voice.id)
        break

# Parler
engine.say("Bonjour, je suis votre Raspberry Pi")
engine.runAndWait()
```

---

## 11. Projets pratiques

### Projet 1 : Sonnette vidéo

```python
#!/usr/bin/env python3
"""
sonnette_video.py - Sonnette avec caméra et notification
"""

from picamera2 import Picamera2
from gpiozero import Button, Buzzer
import cv2
from datetime import datetime
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.image import MIMEImage
import os

# Configuration
bouton = Button(17)
buzzer = Buzzer(27)
DOSSIER = "sonnette"
os.makedirs(DOSSIER, exist_ok=True)

# Caméra
picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

def capturer_visiteur():
    """Capture une photo du visiteur"""
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{DOSSIER}/visiteur_{timestamp}.jpg"

    frame = picam2.capture_array()
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

    # Ajouter timestamp
    cv2.putText(frame_bgr, timestamp, (10, 30),
                cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)

    cv2.imwrite(filename, frame_bgr)
    return filename

def sonnette_appuyee():
    """Callback quand la sonnette est appuyée"""
    print("Ding dong!")

    # Son
    buzzer.beep(on_time=0.3, off_time=0.2, n=2)

    # Photo
    photo = capturer_visiteur()
    print(f"Photo sauvegardée : {photo}")

    # Ici vous pouvez ajouter l'envoi par email ou notification push

bouton.when_pressed = sonnette_appuyee

print("Sonnette vidéo active. Ctrl+C pour arrêter.")

from signal import pause
pause()
```

### Projet 2 : Photomaton

```python
#!/usr/bin/env python3
"""
photomaton.py - Photomaton avec compte à rebours
"""

from picamera2 import Picamera2
from gpiozero import Button, LED
import cv2
from PIL import Image
import time
from datetime import datetime
import os

# Configuration
bouton = Button(17)
led = LED(27)
DOSSIER = "photomaton"
os.makedirs(DOSSIER, exist_ok=True)

picam2 = Picamera2()
config = picam2.create_preview_configuration(
    main={"format": "RGB888", "size": (640, 480)}
)
picam2.configure(config)
picam2.start()

def compte_a_rebours(secondes):
    """Affiche un compte à rebours à l'écran"""
    for i in range(secondes, 0, -1):
        frame = picam2.capture_array()
        frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

        # Afficher le chiffre
        cv2.putText(frame_bgr, str(i), (280, 280),
                    cv2.FONT_HERSHEY_SIMPLEX, 5, (0, 255, 0), 10)

        cv2.imshow("Photomaton", frame_bgr)
        led.on() if i % 2 == 0 else led.off()

        cv2.waitKey(1)
        time.sleep(1)

    led.off()

def prendre_photo():
    """Capture une série de 4 photos"""
    photos = []
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")

    for i in range(4):
        print(f"Photo {i+1}/4")
        compte_a_rebours(3)

        # Flash
        led.on()
        frame = picam2.capture_array()
        frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)
        time.sleep(0.1)
        led.off()

        # Afficher la photo prise
        cv2.imshow("Photomaton", frame_bgr)
        cv2.waitKey(500)

        photos.append(frame_bgr)
        time.sleep(1)

    # Créer la mosaïque
    creer_mosaique(photos, timestamp)

def creer_mosaique(photos, timestamp):
    """Crée une mosaïque 2x2"""
    # Redimensionner
    h, w = 240, 320
    resized = [cv2.resize(p, (w, h)) for p in photos]

    # Assembler
    top = cv2.hconcat([resized[0], resized[1]])
    bottom = cv2.hconcat([resized[2], resized[3]])
    mosaique = cv2.vconcat([top, bottom])

    # Sauvegarder
    filename = f"{DOSSIER}/mosaique_{timestamp}.jpg"
    cv2.imwrite(filename, mosaique)
    print(f"Mosaïque créée : {filename}")

    # Afficher
    cv2.imshow("Photomaton", mosaique)
    cv2.waitKey(3000)

def apercu():
    """Affiche l'aperçu en continu"""
    while not bouton.is_pressed:
        frame = picam2.capture_array()
        frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

        cv2.putText(frame_bgr, "Appuyez sur le bouton", (120, 450),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)

        cv2.imshow("Photomaton", frame_bgr)
        cv2.waitKey(1)

print("Photomaton prêt ! Appuyez sur le bouton.")

try:
    while True:
        apercu()
        prendre_photo()
        time.sleep(2)

except KeyboardInterrupt:
    cv2.destroyAllWindows()
    picam2.stop()
```

---

## 12. Exercices

### Exercice 1 : Capture programmée

Créez un script qui prend une photo toutes les heures et les organise par date.

<details>
<summary>Solution</summary>

```python
from picamera2 import Picamera2
from datetime import datetime
import time
import os

picam2 = Picamera2()
config = picam2.create_still_configuration()
picam2.configure(config)
picam2.start()

while True:
    now = datetime.now()
    dossier = now.strftime("photos/%Y-%m-%d")
    os.makedirs(dossier, exist_ok=True)

    filename = f"{dossier}/{now.strftime('%H-%M-%S')}.jpg"
    picam2.capture_file(filename)
    print(f"Capturé: {filename}")

    time.sleep(3600)  # 1 heure
```
</details>

### Exercice 2 : Détection de mouvement avec alertes

Créez un système qui détecte le mouvement, prend une photo et joue un son d'alerte.

<details>
<summary>Solution</summary>

```python
import cv2
from picamera2 import Picamera2
import pygame
from datetime import datetime
import numpy as np

pygame.mixer.init()
alerte = pygame.mixer.Sound("alerte.wav")

picam2 = Picamera2()
config = picam2.create_preview_configuration(main={"format": "RGB888", "size": (640, 480)})
picam2.configure(config)
picam2.start()

fgbg = cv2.createBackgroundSubtractorMOG2()

while True:
    frame = picam2.capture_array()
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

    fgmask = fgbg.apply(frame_bgr)
    if cv2.countNonZero(fgmask) > 5000:
        filename = f"alerte_{datetime.now().strftime('%H%M%S')}.jpg"
        cv2.imwrite(filename, frame_bgr)
        alerte.play()
        print(f"Alerte! {filename}")

    cv2.imshow("Surveillance", frame_bgr)
    if cv2.waitKey(1) == ord('q'):
        break

cv2.destroyAllWindows()
```
</details>

### Exercice 3 : Filtre interactif

Créez une application avec plusieurs filtres sélectionnables via des boutons GPIO.

<details>
<summary>Solution</summary>

```python
import cv2
from picamera2 import Picamera2
from gpiozero import Button

picam2 = Picamera2()
config = picam2.create_preview_configuration(main={"format": "RGB888", "size": (640, 480)})
picam2.configure(config)
picam2.start()

filtre = 0
btn = Button(17)

def changer_filtre():
    global filtre
    filtre = (filtre + 1) % 4

btn.when_pressed = changer_filtre

filtres = ["Normal", "Gris", "Flou", "Canny"]

while True:
    frame = picam2.capture_array()
    frame_bgr = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

    if filtre == 1:
        frame_bgr = cv2.cvtColor(cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2GRAY), cv2.COLOR_GRAY2BGR)
    elif filtre == 2:
        frame_bgr = cv2.GaussianBlur(frame_bgr, (21, 21), 0)
    elif filtre == 3:
        frame_bgr = cv2.Canny(cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2GRAY), 50, 150)
        frame_bgr = cv2.cvtColor(frame_bgr, cv2.COLOR_GRAY2BGR)

    cv2.putText(frame_bgr, filtres[filtre], (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
    cv2.imshow("Filtres", frame_bgr)

    if cv2.waitKey(1) == ord('q'):
        break

cv2.destroyAllWindows()
```
</details>

---

**Félicitations !** Vous maîtrisez maintenant l'utilisation de la caméra et les fonctionnalités multimédia du Raspberry Pi. Ces compétences sont essentielles pour des projets de surveillance, robotique, et bien plus.

➡️ **Prochain module** : [Module 8 - Projets Réseau](../08_Projets_Reseau/08_cours.md)
