# BioPatch AI

**Optical skin lesion screening prototype — ESP32-CAM macro imaging paired with a two-stage EfficientNet-B0 classifier.**

> **Clinical notice:** BioPatch is an engineering prototype and screening aid, not a diagnostic medical device. It does not replace a dermatologist or a histopathological biopsy.

---

## 01. What BioPatch Does (In Plain Terms)

BioPatch helps screen suspicious skin spots early using two parts working together:

1. **A compact optical sensor (`ESP32-CAM`)** with a macro lens and a ring of 8 cross-polarized LEDs that light up the skin evenly without shiny surface glare.
2. **A local web app + Python AI server** running on your laptop. You can capture a photo from the ESP32-CAM over Wi-Fi, use a laptop webcam/file upload, or test with built-in ISIC 2019 sample lesions.

All image analysis runs locally on `127.0.0.1` — no patient photos are sent to external cloud servers.

---

## 02. End-to-End Flowcharts

### System & Screening Pipeline

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#DFE7EA', 'primaryTextColor': '#23231A', 'primaryBorderColor': '#846A6A', 'lineColor': '#846A6A', 'secondaryColor': '#EFF2E6', 'tertiaryColor': '#EBF0F2', 'fontFamily': 'DM Sans, sans-serif' }}}%%
flowchart TD
    A["Skin Lesion Capture"] --> B{"CameraSource Driver"}
    B -->|"ESP32-CAM Link"| C["ESP32 HTTP Server (/jpg or /capture)"]
    B -->|"Upload / Webcam"| D["Browser File Picker or Webcam"]
    B -->|"Preset Samples"| E["Bundled ISIC 2019 Test Images"]

    C -->|"Vite Proxy (/esp32-proxy)"| F["Scan Station Calibration"]
    D --> F
    E --> F

    F -->|"JPEG Blob via POST /analyze"| G["FastAPI Backend (:8000)"]
    G --> H["Preprocess: RGB + Resize 224x224 + ImageNet Normalize"]
    H --> I["Stage 1: EfficientNet-B0 Screening (model1_screening.pth)"]

    I -->|"Class 0: Non-target"| J["Result: Benign / No Immediate Concern"]
    I -->|"Class 1: Cancer / Suspicious"| K["Stage 2: EfficientNet-B0 Typing (model2_cancer_type.pth)"]

    K --> L["Softmax Scores: BCC / SCC / Melanoma"]
    J --> M["Dual-Coded Result Card + Local History"]
    L --> M
```

### How the Frontend Talks to the ESP32-CAM

Browsers often block direct `fetch()` calls from a local web app to a raw `192.168.x.x` device because of CORS and Private Network Access rules. BioPatch handles this cleanly with a built-in relay:

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#DFE7EA', 'primaryTextColor': '#23231A', 'primaryBorderColor': '#846A6A', 'lineColor': '#846A6A', 'secondaryColor': '#EFF2E6', 'tertiaryColor': '#EBF0F2', 'fontFamily': 'DM Sans, sans-serif' }}}%%
sequenceDiagram
    autonumber
    actor User as User / Clinician
    participant UI as React Scan Page (:5173)
    participant Relay as Vite Proxy (/esp32-proxy)
    participant ESP as ESP32-CAM (2.4 GHz Wi-Fi)
    participant API as FastAPI AI Server (:8000)

    User->>UI: Click "Test Link" or open ESP32-CAM tab
    UI->>Relay: GET /esp32-proxy?url=http://<ESP_IP>/jpg
    Relay->>ESP: HTTP GET /jpg (fallback: /capture, /status)
    ESP-->>Relay: 200 OK (image/jpeg bytes)
    Relay-->>UI: Live frame (polled every 1.5s)
    User->>UI: Click "Capture & Analyze Lesion"
    UI->>UI: Apply brightness/contrast calibration on Canvas
    UI->>API: POST /analyze (multipart/form-data JPEG)
    API-->>UI: JSON { screening_result, cancer_type, probabilities }
```

---

## 03. How the ESP32-CAM Hardware Works & Pin Diagrams

### Optical Head Layout (42 mm BioPatch Enclosure)

```text
          [ ESP32-CAM Board + Wi-Fi Antenna ]
                         |
                 OV2640 Ribbon Cable
                         |
      .-------------------------------------.
     /   .-------------------------------.   \
    |   /   o  o  8x Cross-Polarized  o   \   |  <-- Diffused LED ring
    |  |   o     +---------------+     o   |  |      suppresses skin glare
    |  |   o     | 12mm Macro    |     o   |  |      (no immersion gel needed)
    |   \   o    | OV2640 Lens   |    o   /   |
     \   '-------+---------------+-------'   /
      '-------------------------------------'
         ^ Outer hydrogel adhesive contact ring
```

### 1. Programming / Flashing Pinout (FTDI USB-to-TTL <-> ESP32-CAM)

The standard **AI-Thinker ESP32-CAM** does not have a built-in USB port. Connect a 5V USB-to-TTL (FTDI) adapter like this to flash firmware:

```text
   USB-to-TTL (FTDI)                  ESP32-CAM (AI-Thinker)
  +-----------------+                +----------------------+
  |  5V  (VCC)  ----+--------------->|  5V   (Power In)     |
  |  GND        ----+--------------->|  GND                 |
  |  TX         ----+--------------->|  U0R  (GPIO 3 / RX)  |
  |  RX         <---+----------------|  U0T  (GPIO 1 / TX)  |
  +-----------------+                |                      |
                                     |  IO0  <--+           |
  * Flashing only: jumper IO0 to GND |  GND  <--+ (Jumper)  |
  * Remove jumper + press RST to run +----------------------+
```

> **Tip:** Power the ESP32-CAM on the **5V pin** with a stable 5V / >=500 mA supply. Under-powering via 3.3V often causes brownout resets when Wi-Fi and the camera turn on together.

### 2. Internal Camera & Reference Peripheral Pin Map

The camera module pins on an AI-Thinker ESP32-CAM are hardwired internally on the PCB. When the microSD card slot is not used, `GPIO 12, 13, 14, 15` (and `GPIO 2 / 4`) are available for the BioPatch OLED screen, Button 1, and LED ring:

```text
                    AI-Thinker ESP32-CAM Pinout
                  +-----------------------------+
        5V  (In)  | o  5V            3.3V   o | 3.3V (Out - OLED VCC)
        GND       | o  GND           GPIO16 o | U2RX (PSRAM CS)
        GPIO12    | o  HS2_D2        GPIO0  o | <-- Boot Mode / XCLK
        GPIO13    | o  HS2_D3        GND    o | GND
        GPIO15    | o  HS2_CMD       VCC    o | 3.3V / 5V Selector
        GPIO14    | o  HS2_CLK       U0R    o | GPIO3 (Serial RX)
        GPIO2     | o  HS2_D0        U0T    o | GPIO1 (Serial TX)
        GPIO4     | o  HS2_D1 / LED  GND    o | GND
                  +-----------------------------+
```

| Subsystem | Signal / Pin | ESP32-CAM GPIO | Notes |
| :--- | :--- | :--- | :--- |
| **OV2640 Camera (Fixed)** | `PWDN` / `XCLK` | `GPIO 32` / `GPIO 0` | PCB-wired; `RESET` = `-1` |
| **OV2640 Camera (Fixed)** | `SIOD` (SDA) / `SIOC` (SCL) | `GPIO 26` / `GPIO 27` | Camera SCCB I2C bus |
| **OV2640 Camera (Fixed)** | `VSYNC` / `HREF` / `PCLK` | `GPIO 25` / `23` / `22` | Frame sync & pixel clock |
| **OV2640 Data Bus (Fixed)** | `Y9` .. `Y2` (D7..D0) | `35, 34, 39, 36, 21, 19, 18, 5` | 8-bit parallel pixel data |
| **Onboard Flash / LED Ring** | `LED_PIN` (default `GPIO 4`) | `GPIO 4` (or `GPIO 12` MOSFET) | Active HIGH; matches `LED_PIN` in `biopatch_cam.ino` |
| **OLED Display (Optional)** | `VCC` / `GND` / `SDA` / `SCL` | `3.3V` / `GND` / `GPIO 14` / `GPIO 15` | Set `#define USE_OLED 1` in `biopatch_cam.ino` |
| **Screen Switch** | `Button 1` (`BUTTON1_PIN`) | `GPIO 13` -> `GND` | `INPUT_PULLUP`; toggles OLED Screen 1 <-> Screen 2 (IP) |

### Flashing the Firmware (`esp32/biopatch_cam/biopatch_cam.ino`)

1. Install **Arduino IDE** and add the **ESP32** board package (`esp32` by Espressif Systems in Boards Manager).
2. Open [`esp32/biopatch_cam/biopatch_cam.ino`](esp32/biopatch_cam/biopatch_cam.ino) and set your 2.4 GHz Wi-Fi credentials (`WIFI_SSID` and `WIFI_PASS`).
   - If you have a `0.96"` SSD1306 I2C OLED wired to `GPIO 14` / `GPIO 15`, install **Adafruit SSD1306** + **Adafruit GFX Library** and change `#define USE_OLED 0` to `1`. Leave `0` for headless use (zero extra libraries needed).
3. In Arduino IDE **Tools**:
   - **Board:** `AI Thinker ESP32-CAM`
   - **Partition Scheme:** `Huge APP (3MB No OTA/1MB SPIFFS)`
   - **Upload Speed:** `115200`
4. Connect the FTDI adapter as shown above with **`IO0` jumpered to `GND`**, press **RST** on the ESP32-CAM, and click **Upload**.
5. Remove the **`IO0` -> `GND`** jumper, open **Serial Monitor** at `115200` baud, and press **RST**. You will see `Dashboard IP: http://192.168.x.x`.

### Endpoints the Firmware Exposes

| Endpoint | Purpose | Used By |
| :--- | :--- | :--- |
| `GET /jpg` (or `/capture`) | Returns a fresh `image/jpeg` frame | `Esp32CamSource.js`, `backend/main.py` (`/esp32/frame`) |
| `GET /status` | Returns JSON device, Wi-Fi RSSI, and LED state | `Esp32CamSource.js` (`testConnection()`), `/esp32/test` |
| `GET /led?state=on\|off\|toggle` | Controls the illumination LED pin | Manual / ring-light testing |

---

## 04. Project Structure

```text
BioPatchAI/                            # Git repository root (satyamchanana/BioPatchAI)
├── .gitignore                         # Excludes venv/, .venv/, dataset/, node_modules/, caches
├── README.md
├── requirements.txt
├── esp32/
│   └── biopatch_cam/
│       └── biopatch_cam.ino           # AI-Thinker ESP32-CAM firmware (/jpg, /capture, /status, /led)
├── backend/
│   ├── main.py                        # FastAPI endpoints: /, /health, /analyze, /esp32/test, /esp32/frame
│   └── inference.py                   # Loads model1 & model2 EfficientNet-B0 checkpoints
├── models/
│   ├── model1_screening.pth           # Stage 1 binary classifier (non_target vs. suspicious)
│   └── model2_cancer_type.pth         # Stage 2 classifier (BCC, SCC, MEL)
├── training/
│   ├── prepare_dataset.py             # Splits ISIC 2019 ground truth CSV
│   ├── train_model1.py                # Trains Stage 1 screening model
│   └── train_model2.py                # Trains Stage 2 cancer-type model
├── dataset/                           # Ignored by Git (ISIC 2019 images & CSVs)
└── frontend/                          # React 19 + Vite + Tailwind CSS v4 web app
    ├── public/samples/                # Built-in ISIC 2019 sample photos for demo mode
    ├── src/
    │   ├── components/                # Header, Footer, DeviceSettingsModal, SVG diagrams
    │   ├── pages/                     # LandingPage, ScanPage, ResultPage, HistoryPage, AboutPage
    │   ├── services/
    │   │   ├── camera/                # CameraSource, MockSource, FileUploadSource, Esp32CamSource
    │   │   ├── api.js                 # Calls POST /analyze and normalizes response
    │   │   ├── config.js              # Reads/saves ESP32 IP, API URL, and Mock toggle
    │   │   └── storage.js             # LocalStorage scan history (no cloud DB)
    │   └── index.css                  # Editorial color tokens & typography
    ├── package.json
    └── vite.config.js                 # /api -> :8000 and /esp32-proxy relay middleware
```

---

## 05. Quick Setup (Step by Step)

**Prerequisites:** Python 3.11 or 3.12, Node.js 18+, and a modern browser.

### Step 1 — Start the Python AI Backend

Open **PowerShell #1** at the repository root (important: `uvicorn` imports `backend.inference`, so it must run from this directory):

```powershell
cd C:\BioPatchAI\BioPatchAI\BioPatchAI
```

If you already have `.venv` locally, activate it; otherwise create one and install dependencies:

```powershell
# First-time setup (skip if .venv already exists)
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Start the FastAPI server:

```powershell
.\.venv\Scripts\Activate.ps1
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

Verify it is running at `http://127.0.0.1:8000/health` (returns `{"status": "healthy", ...}`).

### Step 2 — Start the React Frontend

Open **PowerShell #2**:

```powershell
cd C:\BioPatchAI\BioPatchAI\BioPatchAI\frontend
npm install
npm run dev
```

Open **`http://127.0.0.1:5173/`** in your browser.

### Step 3 — Connect the ESP32-CAM (or Test Offline)

- **With hardware:**
  1. Connect both your laptop and the ESP32-CAM to the same **2.4 GHz Wi-Fi** network.
  2. Press **Button 1** on the BioPatch hardware to open **OLED Screen 2** (or check Arduino Serial Monitor at `115200` baud) to read the device IP (e.g. `http://192.168.1.100`).
  3. In the web app header, click the **ESP32 Live / Mock Mode** pill -> enter the ESP32 IP -> click **Test Link** -> **Save Configuration**.
  4. On **Scan & Camera**, select **ESP32-CAM Link**, align the lesion inside the dashed ring, adjust brightness/contrast if needed, and click **Capture & Analyze Lesion**.
- **Without hardware:**
  - Switch the Scan Station tab to **Preset Samples (Judges)** or **Upload / Webcam** to test the full AI pipeline right away.

---

## 06. Keeping Git Commits Small (Why the Folder Was 8.4 GB)

Excluding `dataset/`, almost all of the ~8.4 GB on disk comes from **installed dependencies**, not your source code:

- `venv\` and `.venv\` inside `C:\BioPatchAI\BioPatchAI\BioPatchAI\` (two separate Python virtual environments containing PyTorch & CUDA binaries)
- `frontend\node_modules\` (npm packages)

The updated `.gitignore` excludes `venv/`, `.venv/`, `env/`, `node_modules/`, `__pycache__/`, `dataset/`, `dist/`, and local PDFs/reports so Git only tracks your code and documentation.

**Before committing:**

```powershell
cd C:\BioPatchAI\BioPatchAI\BioPatchAI
git status
```

Make sure `venv/`, `.venv/`, and `dataset/` do **not** appear in `git status`. If you want an even smaller commit (under ~1 MB instead of ~45 MB), you can also keep `*.pth` weights in GitHub Releases or Git LFS instead of a normal commit.

---

## 07. Frontend Design Language

BioPatch intentionally avoids generic dark-mode neon dashboards in favor of a calm, readable clinical notebook palette defined in `frontend/src/index.css`:

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Pale Slate** | `#ACBCC3` | Page canvas & subtle backgrounds |
| **Surface Mist / Card** | `#DFE7EA` / `#EBF0F2` | Cards, panels, and header |
| **Smoky Rose** | `#846A6A` | Hairline borders, technical diagrams, secondary badges |
| **Carbon Black** | `#23231A` | Primary ink, high-contrast headings & dark frames |
| **Palm Leaf** | `#949D6A` | Primary actions, active indicators, benign markers |

- **Typography:** `Fraunces` (editorial headings), `DM Sans` (body), `JetBrains Mono` (device IPs, probabilities, timestamps).
- **Accessibility:** Risk states use text + icon + shape together rather than relying on color alone, and white text is never placed on Palm Leaf.

---

## 08. API Reference

| Method & Path | Description |
| :--- | :--- |
| `GET /health` | Confirms backend and both PyTorch models are loaded |
| `POST /analyze` | Accepts `multipart/form-data` with field `file` (JPEG/PNG) and returns two-stage screening output |
| `GET /esp32/test?url=...` | Backend reachability check against `/jpg`, `/capture`, `/status`, `/` |
| `GET /esp32/frame?url=...` | Relays a single JPEG snapshot from the ESP32-CAM |

---

## 09. Retraining the Models (Optional)

If you want to retrain on the **ISIC 2019** dataset:

1. Place `ISIC_2019_Training_Input/` and `ISIC_2019_Training_GroundTruth.csv` under `C:\BioPatchAI\BioPatchAI\BioPatchAI\dataset\ISIC_2019\`.
2. Run from `C:\BioPatchAI\BioPatchAI\BioPatchAI\`:
   ```powershell
   python training/prepare_dataset.py
   python training/train_model1.py
   python training/train_model2.py
   ```
   Checkpoints are saved to `models/model1_screening.pth` (2 classes: `non_target`, `cancer_suspicious`) and `models/model2_cancer_type.pth` (3 classes: `BCC`, `SCC`, `MEL`).
