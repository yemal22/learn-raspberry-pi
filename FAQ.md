# FAQ - Questions Fréquentes Raspberry Pi

Ce document répond aux questions les plus courantes rencontrées lors de l'apprentissage du Raspberry Pi.

---

## Installation et Démarrage

### Mon Pi ne démarre pas, l'écran reste noir

**Causes possibles et solutions :**

1. **Alimentation insuffisante**
   - Le Pi 4 nécessite 5V/3A (USB-C), le Pi 3 nécessite 5V/2.5A
   - Utilisez l'alimentation officielle Raspberry Pi
   - Un éclair jaune à l'écran = sous-alimentation

2. **Carte SD corrompue ou mal flashée**
   - Reflashez avec Raspberry Pi Imager
   - Essayez une autre carte SD (classe 10 minimum)
   - Vérifiez que le fichier boot est bien présent

3. **Câble HDMI défectueux**
   - Pi 4 : utilisez le port HDMI0 (celui près de l'USB-C)
   - Testez avec un autre câble

4. **Image incompatible**
   - Vérifiez que l'image correspond à votre modèle de Pi

### Comment accéder à mon Pi sans écran (headless) ?

```bash
# 1. Après avoir flashé la carte SD, créez ces fichiers sur la partition boot :

# Activer SSH - créer un fichier vide nommé "ssh"
touch /boot/ssh

# Configurer le Wi-Fi - créer wpa_supplicant.conf
cat > /boot/wpa_supplicant.conf << 'EOF'
country=FR
ctrl_interface=DIR=/var/run/wpa_supplicant GROUP=netdev
update_config=1

network={
    ssid="VotreWiFi"
    psk="VotreMotDePasse"
    key_mgmt=WPA-PSK
}
EOF

# 2. Insérez la carte, démarrez, puis trouvez l'IP avec :
ping raspberrypi.local
# ou scannez votre réseau

# 3. Connectez-vous
ssh pi@raspberrypi.local
# Mot de passe par défaut : raspberry
```

### Comment trouver l'adresse IP de mon Pi ?

**Depuis le Pi :**
```bash
hostname -I
ip addr show
```

**Depuis un autre ordinateur :**
```bash
# Linux/Mac
ping raspberrypi.local
arp -a | grep raspberry

# Scanner le réseau
nmap -sn 192.168.1.0/24
```

**Depuis la box internet :**
- Accédez à l'interface admin de votre routeur (ex: 192.168.1.1)
- Consultez la liste des appareils connectés

---

## GPIO et Électronique

### Mon GPIO ne fonctionne pas, aucune sortie

**Vérifications :**

1. **Le script s'exécute-t-il en tant que root ?**
   ```bash
   # Avec gpiozero, pas besoin de sudo
   python3 mon_script.py

   # Avec RPi.GPIO, parfois nécessaire
   sudo python3 mon_script.py
   ```

2. **La bonne numérotation ?**
   ```python
   # gpiozero utilise BCM par défaut
   led = LED(17)  # GPIO17, pas pin 17 !

   # RPi.GPIO - spécifiez le mode
   GPIO.setmode(GPIO.BCM)  # ou GPIO.BOARD
   ```

3. **Le GPIO est-il désactivé ?**
   ```bash
   # Vérifier dans raspi-config
   sudo raspi-config
   # Interface Options > GPIO Access
   ```

### Quelle résistance pour une LED ?

**Formule : R = (Vcc - Vled) / I**

| LED | Vled | Courant | Résistance (3.3V) | Résistance (5V) |
|-----|------|---------|-------------------|-----------------|
| Rouge | 2.0V | 20mA | 68Ω | 150Ω |
| Verte | 2.2V | 20mA | 56Ω | 140Ω |
| Bleue | 3.2V | 20mA | 10Ω | 90Ω |
| Blanche | 3.2V | 20mA | 10Ω | 90Ω |

**Pour plus de sécurité, utilisez 220Ω ou 330Ω (LED moins brillante mais durée de vie plus longue).**

### Puis-je connecter un composant 5V au GPIO ?

**NON directement !** Le GPIO du Pi fonctionne en 3.3V. Une tension de 5V peut l'endommager définitivement.

**Solutions :**

1. **Diviseur de tension** (pour signaux lents)
   ```
   5V ----[R1=1kΩ]----+---- GPIO (3.3V)
                      |
                   [R2=2kΩ]
                      |
                     GND
   ```

2. **Level shifter** (pour signaux rapides)
   - Module bidirectionnel (ex: TXS0108E)
   - Fonctionne dans les deux sens

3. **Optocoupler** (isolation galvanique)
   - Sécurité maximale
   - Idéal pour les charges dangereuses

### Différence entre GPIO.BCM et GPIO.BOARD ?

| Mode | Description | Exemple |
|------|-------------|---------|
| BCM | Numéros du processeur Broadcom | GPIO17 |
| BOARD | Position physique sur le connecteur | Pin 11 |

```python
# BCM - GPIO17 (recommandé, cohérent entre modèles)
GPIO.setmode(GPIO.BCM)
GPIO.setup(17, GPIO.OUT)

# BOARD - Pin physique 11
GPIO.setmode(GPIO.BOARD)
GPIO.setup(11, GPIO.OUT)
```

**Conseil :** Utilisez BCM avec gpiozero, c'est le standard moderne.

### Comment protéger mon GPIO des interférences ?

1. **Résistances pull-up/pull-down** (10kΩ)
   ```python
   # Intégrées avec gpiozero
   bouton = Button(17, pull_up=True)
   ```

2. **Condensateurs de découplage** (100nF près des composants)

3. **Debouncing** pour les boutons
   ```python
   bouton = Button(17, bounce_time=0.1)  # 100ms debounce
   ```

4. **Câbles courts** et blindés si possible

---

## Capteurs

### Mon DHT22 renvoie des erreurs de lecture

**Causes courantes :**

1. **Timing critique**
   ```python
   import adafruit_dht
   import board

   dht = adafruit_dht.DHT22(board.D4)

   # Plusieurs tentatives nécessaires
   for _ in range(3):
       try:
           temp = dht.temperature
           humidity = dht.humidity
           print(f"{temp}°C, {humidity}%")
           break
       except RuntimeError:
           time.sleep(2)  # Attendre avant de réessayer
   ```

2. **Alimentation instable**
   - Ajoutez un condensateur 100µF entre VCC et GND
   - Utilisez 5V si possible (le data reste compatible 3.3V)

3. **Câbles trop longs**
   - Maximum recommandé : 20m avec résistance pull-up de 10kΩ
   - Pour les longues distances, préférez le DS18B20

4. **Lecture trop fréquente**
   - Minimum 2 secondes entre les lectures

### Mon capteur HC-SR04 donne des mesures aberrantes

**Solutions :**

1. **Diviseur de tension obligatoire** sur ECHO (5V → 3.3V)
   ```
   ECHO ----[1kΩ]----+---- GPIO
                     |
                  [2kΩ]
                     |
                    GND
   ```

2. **Filtrer les valeurs**
   ```python
   import statistics

   def mesure_filtree(sensor, nb_mesures=5):
       mesures = []
       for _ in range(nb_mesures):
           d = sensor.distance * 100
           if 2 < d < 400:  # Plage valide
               mesures.append(d)
           time.sleep(0.05)
       return statistics.median(mesures) if mesures else None
   ```

3. **Environnement**
   - Les surfaces molles absorbent les ultrasons
   - Angle de détection : ~15°

### Pourquoi mon capteur I2C n'est pas détecté ?

```bash
# Scanner les adresses I2C
sudo i2cdetect -y 1
```

**Si rien n'apparaît :**

1. **I2C activé ?**
   ```bash
   sudo raspi-config
   # Interface Options > I2C > Enable
   ```

2. **Câblage correct ?**
   - SDA → GPIO2 (Pin 3)
   - SCL → GPIO3 (Pin 5)
   - N'oubliez pas GND et VCC

3. **Pull-ups présents ?**
   - Certains modules ont des pull-ups intégrés
   - Sinon, ajoutez 4.7kΩ entre SDA-VCC et SCL-VCC

4. **Alimentation suffisante ?**
   - Certains modules nécessitent 5V

5. **Conflit d'adresse ?**
   - Plusieurs composants avec la même adresse
   - Certains modules permettent de changer l'adresse (pont soudure)

---

## Communication

### Erreur "Permission denied" sur /dev/ttyUSB0

```bash
# Ajouter l'utilisateur au groupe dialout
sudo usermod -aG dialout $USER

# Puis déconnectez-vous et reconnectez-vous
# ou redémarrez
```

### Mon module RFID RC522 ne lit pas les cartes

1. **SPI activé ?**
   ```bash
   sudo raspi-config
   # Interface Options > SPI > Enable

   # Vérifier
   ls /dev/spi*
   # Doit afficher /dev/spidev0.0 et /dev/spidev0.1
   ```

2. **Câblage correct**
   ```
   RC522   |   Pi
   --------|--------
   SDA     |   GPIO8 (CE0)
   SCK     |   GPIO11 (SCLK)
   MOSI    |   GPIO10 (MOSI)
   MISO    |   GPIO9 (MISO)
   IRQ     |   (non connecté)
   GND     |   GND
   RST     |   GPIO25
   3.3V    |   3.3V
   ```

3. **Distance de lecture**
   - Le RC522 lit à ~3cm maximum
   - Collez bien la carte sur le lecteur

### Bluetooth ne trouve pas mon appareil

```bash
# 1. Vérifier que Bluetooth est actif
sudo systemctl status bluetooth

# 2. Scanner les appareils
bluetoothctl
> power on
> agent on
> scan on
# Attendez que l'appareil apparaisse
> pair XX:XX:XX:XX:XX:XX
> trust XX:XX:XX:XX:XX:XX
> connect XX:XX:XX:XX:XX:XX
```

**Si rien ne fonctionne :**
```bash
# Réinitialiser Bluetooth
sudo systemctl restart bluetooth
sudo hciconfig hci0 reset
```

---

## Caméra

### "Camera not detected" avec Picamera2

1. **Caméra activée ?**
   ```bash
   sudo raspi-config
   # Interface Options > Legacy Camera > Disable
   # (Picamera2 utilise libcamera, pas l'ancien système)

   # Redémarrer
   sudo reboot
   ```

2. **Câble bien connecté ?**
   - Le côté bleu du câble vers le port Ethernet
   - Vérifiez le connecteur du module caméra aussi

3. **Test avec libcamera**
   ```bash
   libcamera-hello
   # ou
   libcamera-still -o test.jpg
   ```

4. **Permissions**
   ```bash
   sudo usermod -aG video $USER
   # Déconnexion/reconnexion nécessaire
   ```

### Comment améliorer les performances de OpenCV ?

1. **Réduire la résolution**
   ```python
   picam2.configure(picam2.create_preview_configuration(
       main={"size": (640, 480)}  # Au lieu de 1920x1080
   ))
   ```

2. **Utiliser le format BGR directement**
   ```python
   # Évite la conversion
   config = picam2.create_preview_configuration(
       main={"format": "BGR888"}
   )
   ```

3. **Traiter une image sur N**
   ```python
   frame_count = 0
   while True:
       frame = picam2.capture_array()
       frame_count += 1
       if frame_count % 3 == 0:  # 1 image sur 3
           # Traitement lourd ici
   ```

4. **Multithreading**
   ```python
   from threading import Thread
   from queue import Queue

   # Capture dans un thread, traitement dans un autre
   ```

---

## Réseau et Web

### Mon serveur Flask n'est pas accessible depuis un autre PC

```python
# Par défaut, Flask n'écoute que localhost
# Changez pour écouter sur toutes les interfaces :
app.run(host='0.0.0.0', port=5000)
```

**Vérifications supplémentaires :**

1. **Pare-feu**
   ```bash
   sudo ufw allow 5000
   # ou
   sudo iptables -A INPUT -p tcp --dport 5000 -j ACCEPT
   ```

2. **Même réseau ?**
   - Le PC et le Pi doivent être sur le même sous-réseau

3. **IP correcte ?**
   ```bash
   hostname -I
   # Utilisez cette IP depuis le navigateur
   ```

### Erreur "Address already in use" (port occupé)

```bash
# Trouver le processus utilisant le port
sudo lsof -i :5000
# ou
sudo netstat -tulpn | grep 5000

# Tuer le processus
sudo kill -9 <PID>
```

**Ou changez de port dans votre application.**

### MQTT : "Connection refused"

1. **Mosquitto tourne ?**
   ```bash
   sudo systemctl status mosquitto
   sudo systemctl start mosquitto
   ```

2. **Configuration listener**
   ```bash
   # /etc/mosquitto/mosquitto.conf
   listener 1883
   allow_anonymous true  # Pour les tests uniquement !
   ```

3. **Pare-feu**
   ```bash
   sudo ufw allow 1883
   ```

---

## Performance et Stabilisation

### Mon Pi chauffe beaucoup

**Températures normales :**
- Idle : 40-50°C
- Charge légère : 50-65°C
- Charge intense : 65-80°C
- **Throttling à 80°C**

**Solutions :**

1. **Vérifier la température**
   ```bash
   vcgencmd measure_temp
   ```

2. **Ajouter un dissipateur thermique** (recommandé)

3. **Ajouter un ventilateur** (pour charge continue)

4. **Boîtier ventilé** (ICE Tower, Pibow, etc.)

5. **Réduire la fréquence** (si nécessaire)
   ```bash
   # /boot/config.txt
   arm_freq=1500  # Au lieu de 1800 sur Pi 4
   ```

### Mon Pi "freeze" ou redémarre

1. **Alimentation insuffisante**
   - Symptôme : éclair jaune à l'écran
   - Solution : alimentation officielle

2. **Carte SD défectueuse**
   - Testez avec une autre carte
   - Utilisez une carte de qualité (SanDisk, Samsung)

3. **Température excessive**
   - Ajoutez un refroidissement

4. **Consommation des périphériques USB**
   - Utilisez un hub alimenté pour les périphériques gourmands

5. **Logs système**
   ```bash
   dmesg | tail -50
   journalctl -xe
   ```

### Comment optimiser la durée de vie de ma carte SD ?

1. **Réduire les écritures**
   ```bash
   # Logs en RAM
   # /etc/fstab
   tmpfs /tmp tmpfs defaults,noatime,nosuid,size=100m 0 0
   tmpfs /var/log tmpfs defaults,noatime,nosuid,size=50m 0 0
   ```

2. **Désactiver le swap** (si assez de RAM)
   ```bash
   sudo dphys-swapfile swapoff
   sudo systemctl disable dphys-swapfile
   ```

3. **Boot depuis SSD/USB** (recommandé pour usage intensif)

---

## Python et Programmation

### "Module not found" alors que je l'ai installé

```bash
# Vérifiez avec quel Python vous l'avez installé
pip3 show nom_module

# Python 3 avec pip3
pip3 install nom_module

# Ou dans un environnement virtuel
python3 -m venv venv
source venv/bin/activate
pip install nom_module
```

### Mon script Python ne démarre pas au boot

**Méthode recommandée : systemd**

```bash
# Créer /etc/systemd/system/monscript.service
[Unit]
Description=Mon script Python
After=network.target

[Service]
ExecStart=/usr/bin/python3 /home/pi/script.py
WorkingDirectory=/home/pi
User=pi
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

```bash
# Activer
sudo systemctl daemon-reload
sudo systemctl enable monscript
sudo systemctl start monscript

# Vérifier
sudo systemctl status monscript
journalctl -u monscript -f
```

### Différence entre gpiozero et RPi.GPIO ?

| Aspect | gpiozero | RPi.GPIO |
|--------|----------|----------|
| Niveau | Haut niveau, orienté objet | Bas niveau |
| Syntaxe | `led = LED(17); led.on()` | `GPIO.setup(17, OUT); GPIO.output(17, HIGH)` |
| Callbacks | Intégrés (`button.when_pressed = func`) | Manuels |
| PWM | Simple (`led.value = 0.5`) | Plus complexe |
| Cleanup | Automatique | Manuel (`GPIO.cleanup()`) |
| Recommandation | **Débutants et projets rapides** | Contrôle précis, compatibilité |

**Conseil :** Commencez avec gpiozero, passez à RPi.GPIO si vous avez besoin de contrôle plus fin.

---

## Sécurité

### Comment sécuriser mon Pi accessible depuis Internet ?

1. **Changer le mot de passe par défaut !**
   ```bash
   passwd
   ```

2. **Créer un nouvel utilisateur et désactiver "pi"**
   ```bash
   sudo adduser monutilisateur
   sudo usermod -aG sudo monutilisateur
   # Tester la connexion avec le nouvel utilisateur
   # Puis désactiver pi
   sudo usermod -L pi
   ```

3. **Authentification SSH par clé**
   ```bash
   # Sur votre PC
   ssh-keygen -t ed25519
   ssh-copy-id utilisateur@raspberry

   # Sur le Pi, désactiver les mots de passe
   sudo nano /etc/ssh/sshd_config
   # PasswordAuthentication no
   sudo systemctl restart sshd
   ```

4. **Fail2ban contre le bruteforce**
   ```bash
   sudo apt install fail2ban
   sudo systemctl enable fail2ban
   ```

5. **Pare-feu UFW**
   ```bash
   sudo apt install ufw
   sudo ufw default deny incoming
   sudo ufw allow ssh
   sudo ufw enable
   ```

6. **Mises à jour régulières**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

### Mes fichiers .env sont-ils sécurisés ?

```bash
# Permissions restrictives
chmod 600 .env

# Ne jamais commiter dans git
echo ".env" >> .gitignore
```

**Pour les secrets sensibles, utilisez :**
- Variables d'environnement système
- Gestionnaire de secrets (HashiCorp Vault)
- Chiffrement des fichiers

---

## Dépannage Général

### Commandes de diagnostic essentielles

```bash
# État général du système
htop                    # CPU, RAM, processus
df -h                   # Espace disque
free -h                 # Mémoire RAM
vcgencmd measure_temp   # Température CPU

# Réseau
ip addr                 # Adresses IP
ping google.com         # Connectivité Internet
sudo netstat -tulpn     # Ports ouverts

# GPIO
gpio readall            # État de tous les GPIO (si wiringpi installé)
cat /sys/kernel/debug/gpio  # Debug GPIO kernel

# Logs
dmesg | tail            # Messages kernel récents
journalctl -xe          # Logs système détaillés
cat /var/log/syslog | tail -50

# Services
systemctl list-units --failed  # Services en échec
```

### Où trouver de l'aide ?

1. **Documentation officielle**
   - https://www.raspberrypi.com/documentation/

2. **Forums**
   - https://forums.raspberrypi.com/
   - https://www.reddit.com/r/raspberry_pi/

3. **Stack Exchange**
   - https://raspberrypi.stackexchange.com/

4. **Discord/IRC**
   - Serveurs communautaires Raspberry Pi

5. **GitHub Issues**
   - Pour les problèmes spécifiques aux bibliothèques

---

*Dernière mise à jour : Mars 2026*
