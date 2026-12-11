# GymTracker

GymTracker ist eine mobile App, mit der man Trainingsprogramme erstellen, Workouts erfassen (Gewicht und Wiederholungen pro Satz) und den eigenen Fortschritt verfolgen kann. Die App funktioniert auch offline (lesend).

## Technologien

- [Ionic](https://ionicframework.com/) mit [Angular](https://angular.dev/) (Standalone Components, Signals)
- [Capacitor](https://capacitorjs.com/) für Android (und iOS)
- [Supabase](https://supabase.com/) als Datenbank (PostgreSQL) und Authentifizierung

### Verwendete Capacitor-Plugins

| Plugin | Zweck |
|---|---|
| `@capacitor/network` | Erkennt, ob das Gerät online oder offline ist |
| `@capacitor/preferences` | Lokale Datenspeicherung (Offline-Kopie der Daten, Fotos) |
| `@capacitor/camera` | Fortschrittsfotos aufnehmen |
| `@capacitor/splash-screen` | Splash Screen beim App-Start |

---

## Voraussetzungen

- [Node.js](https://nodejs.org/) (LTS-Version) und npm
- Ionic CLI: `npm install -g @ionic/cli`
- Ein [Supabase](https://supabase.com/)-Projekt (kostenlos)
- Für Android: [Android Studio](https://developer.android.com/studio) mit einem Emulator oder einem Android-Gerät

---

## 1. Projekt klonen und installieren

```bash
git clone <REPOSITORY-URL> gymtracker
cd gymtracker
npm install
```

## 2. Environment-Datei anlegen

Die Datei mit den Zugangsdaten liegt aus Sicherheitsgründen **nicht** im Repository. Erstellen Sie danach `environment.ts` und `environment.prod.ts` und in den beiden Dateien die Werte aus Dokumentation eintragen.

Beispiel:

```typescript
export const environment = {
  production: false,
  supabaseUrl: 'https://<PROJEKT-ID>.supabase.co',
  supabaseKey: '<ANON- / PUBLISHABLE-KEY>',
  devEmail: '<E-MAIL DES APP-USERS>',
  devPassword: '<PASSWORT DES APP-USERS>'
}
```

## 3. Supabase

Die Datenbank ist bereits eingerichtet und enthält Beispieldaten.
Die API-Keys sind in `environment.ts`.

---

## 4. App im Browser starten

```bash
ionic serve
```

Die App läuft danach unter `http://localhost:8100`.

---

## 5. Android-App erstellen

### 5.1 Web-App bauen und mit Android synchronisieren

```bash
ionic build
npx cap sync android
```

Falls der Ordner `android/` fehlt, zuerst einmalig:

```bash
npx cap add android
```

### 5.2 App-Icon und Splash Screen erzeugen

Die Bilder liegen im Ordner `assets/` (`icon-only.png`, `icon-foreground.png`, `splash.png`):

```bash
npx @capacitor/assets generate --android --iconBackgroundColor "#121212"
npx cap sync android
```

### 5.3 Berechtigungen

In `android/app/src/main/AndroidManifest.xml` muss die Kamera-Berechtigung vorhanden sein:

```xml
<uses-permission android:name="android.permission.CAMERA" />
```

### 5.4 Im Emulator oder auf dem Gerät starten

```bash
npx cap run android
```

oder in Android Studio öffnen (`npx cap open android`) und auf **Run** klicken.

### 5.5 APK erstellen

1. `npx cap open android`
2. In Android Studio: **Build → Generate Signed App Bundle / APK → APK**
3. Keystore auswählen bzw. neu erstellen, Build-Typ **release** wählen
4. Die APK liegt danach unter `android/app/release/`

Vor jeder neuen Version in `android/app/build.gradle` `versionCode` und `versionName` erhöhen.

> **Hinweis Splash Screen:** Ab Android 12 zeigt Android beim Start systembedingt das App-Icon als Splash Screen an. Das vollständige Splash-Bild erscheint auf Geräten mit Android 11 oder älter.

---

## Projektstruktur (Auszug)

```
src/app/
  components/      wiederverwendbare Components (z.B. Navigation, Workout-Erfassung)
  data/            Datenmodelle (Exercise, Workout, WorkoutSet, ...)
  pages/           Seiten der App (Home, Workout, Exercises, Programm, Account)
  services/        Datenzugriff auf Supabase, Netzwerk, Theme
assets/            Quellbilder für App-Icon und Splash Screen
```

## Funktionen

- Übungen verwalten (erstellen, anzeigen, löschen), gruppiert nach Kategorie
- Trainingsprogramme mit Übungen, Sätzen und Wiederholungen
- Workouts erfassen, anzeigen, bearbeiten und löschen
- Validierung der Eingaben (Gewicht 0–120 kg, Reps 0–50)
- Offline-Modus: Daten werden lokal gespeichert und ohne Internet angezeigt
- Online-/Offline-Hinweis
- Fortschrittsfotos mit der Kamera
- Dark Mode (manuell umschaltbar)