# Guide Complet Raspberry Pi : De Débutant à Expert

Un guide pédagogique complet pour maîtriser le Raspberry Pi, de la découverte aux projets avancés.

---

## Structure du cours

| Module | Titre | Description |
|--------|-------|-------------|
| **01** | [Introduction au Raspberry Pi](01_Introduction/01_cours.md) | Histoire, modèles, composants, cas d'usage |
| **02** | [Installation et Configuration](02_Installation_Configuration/02_cours.md) | Raspberry Pi OS, premiers pas, configuration |
| **03** | [Linux et Terminal](03_Linux_et_Terminal/03_cours.md) | Commandes essentielles, fichiers, permissions |
| **04** | [GPIO - Les Bases](04_GPIO_Bases/04_cours.md) | Broches GPIO, LED, boutons, Python |
| **05** | [Capteurs et Actionneurs](05_Capteurs_et_Actionneurs/05_cours.md) | Capteurs divers, moteurs, PWM |
| **06** | [Communication](06_Communication/06_cours.md) | I2C, SPI, UART, protocoles |
| **07** | [Caméra et Multimédia](07_Camera_et_Multimedia/07_cours.md) | Pi Camera, traitement d'image, audio |
| **08** | [Projets Réseau](08_Projets_Reseau/08_cours.md) | Serveur web, API, VPN, NAS |
| **09** | [Automatisation et IoT](09_Automatisation_IoT/09_cours.md) | Home Assistant, MQTT, domotique |
| **10** | [Projets Avancés](10_Projets_Avances/10_cours.md) | Clusters, IA, robotique, optimisation |

---

## Contenu détaillé

### Module 1 : Introduction au Raspberry Pi
- Histoire et philosophie du projet
- Les différents modèles (Pi 5, Pi 4, Zero, Pico)
- Composants et architecture
- Cas d'usage et possibilités
- Matériel nécessaire
- Comparaison avec Arduino

### Module 2 : Installation et Configuration
- Téléchargement de Raspberry Pi OS
- Installation avec Raspberry Pi Imager
- Premier démarrage et configuration
- Connexion SSH et VNC
- Configuration réseau (Wi-Fi, Ethernet)
- Mise à jour du système
- Configuration avancée (raspi-config)

### Module 3 : Linux et Terminal
- Introduction à Linux
- Navigation dans le système de fichiers
- Commandes essentielles (ls, cd, cp, mv, rm, etc.)
- Gestion des fichiers et permissions
- Édition de fichiers (nano, vim)
- Gestion des paquets (apt)
- Scripts Bash
- Tâches planifiées (cron)
- Services systemd

### Module 4 : GPIO - Les Bases
- Comprendre les broches GPIO
- Schéma de numérotation (BCM vs BOARD)
- Premières connexions (LED)
- Programmation Python avec gpiozero
- Programmation avec RPi.GPIO
- Lecture de boutons
- Résistances pull-up/pull-down
- Débouncing
- Exercices pratiques

### Module 5 : Capteurs et Actionneurs
- Types de capteurs
- Capteur de température (DHT11/DHT22)
- Capteur ultrason (HC-SR04)
- Capteur de mouvement (PIR)
- Capteur de lumière (LDR, photorésistance)
- Contrôle de LED RGB
- PWM (Pulse Width Modulation)
- Servomoteurs
- Moteurs DC avec L298N
- Relais et charges haute tension

### Module 6 : Communication
- Protocole I2C
  - Principe et câblage
  - Écran OLED SSD1306
  - Capteurs I2C
- Protocole SPI
  - Principe et câblage
  - Écran LCD
  - RFID (RC522)
- UART / Serial
- Bluetooth
- Communication avec Arduino

### Module 7 : Caméra et Multimédia
- Pi Camera Module
- Installation et configuration
- Prendre des photos
- Enregistrer des vidéos
- Streaming vidéo
- OpenCV et traitement d'image
- Détection de visages/objets
- Time-lapse
- Sortie audio
- Lecteur multimédia (Kodi)

### Module 8 : Projets Réseau
- Serveur web (Apache, Nginx)
- Flask et applications web Python
- API REST
- Base de données (SQLite, MariaDB)
- Serveur DNS (Pi-hole)
- VPN (WireGuard, OpenVPN)
- NAS (Samba, OMV)
- Surveillance réseau
- Tor relay

### Module 9 : Automatisation et IoT
- Introduction à l'IoT
- Protocole MQTT
- Node-RED
- Home Assistant
- Domotique DIY
- Intégration avec assistants vocaux
- Capteurs sans fil
- InfluxDB et Grafana
- Alertes et notifications

### Module 10 : Projets Avancés
- Cluster Kubernetes
- Machine Learning (TensorFlow Lite)
- Robot autonome
- Station météo connectée
- Miroir intelligent
- Console rétro (RetroPie)
- Impression 3D / OctoPrint
- Optimisation et overclocking
- Backup et récupération

---

## Matériel recommandé

### Kit de démarrage
- Raspberry Pi 4 (4GB ou 8GB) ou Pi 5
- Carte microSD (32GB minimum, classe A2)
- Alimentation officielle USB-C
- Boîtier avec ventilateur
- Câble micro-HDMI vers HDMI
- Clavier et souris USB

### Pour les projets électroniques
- Breadboard (plaque d'essai)
- Kit de câbles Dupont (M-M, M-F, F-F)
- LED (différentes couleurs)
- Résistances (220Ω, 1kΩ, 10kΩ)
- Boutons poussoirs
- Capteurs DHT22, HC-SR04, PIR
- Module relais
- Servomoteurs SG90
- Écran OLED I2C

### Optionnel
- Pi Camera Module 3
- Boîtier Argon One
- HATs (écran, audio, PoE)
- GPS Module
- Module RFID RC522

---

## Comment utiliser ce guide

1. **Procurez-vous le matériel** : Au minimum un Raspberry Pi et une carte SD
2. **Suivez l'ordre** : Les modules s'appuient sur les précédents
3. **Pratiquez** : Chaque module contient des exercices
4. **Expérimentez** : N'ayez pas peur de modifier les exemples
5. **Construisez** : Créez vos propres projets !

---

## Prérequis

- Aucune connaissance préalable requise
- Des bases en Python sont utiles (Module 4+)
- Curiosité et envie d'apprendre !

---

## Ressources complémentaires

- [Documentation officielle Raspberry Pi](https://www.raspberrypi.com/documentation/)
- [Forum Raspberry Pi](https://forums.raspberrypi.com/)
- [GitHub Raspberry Pi](https://github.com/raspberrypi)
- [Pinout.xyz](https://pinout.xyz/) - Référence GPIO interactive
