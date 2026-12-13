/*
 * BioPatch AI — ESP32-CAM Optical Dermoscopy Firmware
 * Board: AI-Thinker ESP32-CAM (OV2640 2MP + 12mm Macro Lens)
 *
 * Endpoints exposed on port 80 (matched to Esp32CamSource.js & backend/main.py):
 *   GET /jpg       -> Fresh JPEG snapshot (image/jpeg)
 *   GET /capture   -> Alias for /jpg
 *   GET /status    -> JSON device & Wi-Fi status
 *   GET /led       -> Toggle illumination (?state=on|off|toggle)
 *   GET /          -> Simple device info page
 *
 * Arduino IDE Settings:
 *   - Board:            "AI Thinker ESP32-CAM" (esp32 by Espressif Systems)
 *   - Partition Scheme: "Huge APP (3MB No OTA/1MB SPIFFS)"
 *   - Upload Speed:     115200 (or 460800 if your FTDI adapter supports it)
 *   - Serial Monitor:   115200 baud
 *
 * Flashing reminder:
 *   Bridge IO0 to GND -> press RST -> click Upload -> remove IO0-GND jumper -> press RST.
 */

#include <WiFi.h>
#include <WebServer.h>
#include "esp_camera.h"

// ---------------------------------------------------------------------------
// 1. WI-FI CONFIGURATION (Must be 2.4 GHz — ESP32 does not support 5 GHz)
// ---------------------------------------------------------------------------
const char* WIFI_SSID = "YOUR_2_4GHZ_WIFI_SSID";
const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";

// ---------------------------------------------------------------------------
// 2. OPTIONAL OLED DISPLAY (0.96" SSD1306 I2C on GPIO 14 SDA / GPIO 15 SCL)
//    Set USE_OLED to 1 if an SSD1306 OLED is wired and you have installed
//    "Adafruit SSD1306" and "Adafruit GFX Library" in Arduino Library Manager.
//    Leave as 0 to compile with zero external libraries.
// ---------------------------------------------------------------------------
#define USE_OLED 0

#if USE_OLED
  #include <Wire.h>
  #include <Adafruit_GFX.h>
  #include <Adafruit_SSD1306.h>
  #define OLED_SDA 14
  #define OLED_SCL 15
  #define OLED_ADDR 0x3C
  Adafruit_SSD1306 display(128, 64, &Wire, -1);
  bool oledReady = false;
#endif

// ---------------------------------------------------------------------------
// 3. BIOPATCH PERIPHERALS (Reference GPIOs when microSD slot is unused)
// ---------------------------------------------------------------------------
#define LED_PIN     4   // Onboard flash / MOSFET gate for 8x polarized LED ring
#define BUTTON1_PIN 13  // Active-LOW button to cycle OLED screens (Screen 1 <-> Screen 2)

// ---------------------------------------------------------------------------
// 4. AI-THINKER ESP32-CAM FIXED OV2640 PIN MAP (Do not modify for AI-Thinker)
// ---------------------------------------------------------------------------
#define PWDN_GPIO_NUM     32
#define RESET_GPIO_NUM    -1
#define XCLK_GPIO_NUM      0
#define SIOD_GPIO_NUM     26
#define SIOC_GPIO_NUM     27

#define Y9_GPIO_NUM       35
#define Y8_GPIO_NUM       34
#define Y7_GPIO_NUM       39
#define Y6_GPIO_NUM       36
#define Y5_GPIO_NUM       21
#define Y4_GPIO_NUM       19
#define Y3_GPIO_NUM       18
#define Y2_GPIO_NUM        5
#define VSYNC_GPIO_NUM    25
#define HREF_GPIO_NUM     23
#define PCLK_GPIO_NUM     22

WebServer server(80);

bool ledOn = false;
int currentScreen = 1; // Screen 1: Ready status | Screen 2: Dashboard IP
unsigned long lastButtonPressMs = 0;
bool lastButtonState = HIGH;

// ---------------------------------------------------------------------------
// HELPERS
// ---------------------------------------------------------------------------
void sendCorsHeaders() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "*");
  server.sendHeader("Cache-Control", "no-cache, no-store, must-revalidate");
}

void setLed(bool state) {
  ledOn = state;
  digitalWrite(LED_PIN, ledOn ? HIGH : LOW);
}

void drawOledScreen() {
#if USE_OLED
  if (!oledReady) return;
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);

  if (currentScreen == 1) {
    display.setTextSize(1);
    display.setCursor(0, 0);
    display.println("BIOPATCH AI SENSOR");
    display.drawLine(0, 11, 127, 11, SSD1306_WHITE);

    display.setCursor(0, 20);
    display.print("Wi-Fi: ");
    display.println(WiFi.status() == WL_CONNECTED ? "Connected" : "Offline");

    display.setCursor(0, 32);
    display.print("LED Ring: ");
    display.println(ledOn ? "ON" : "OFF");

    display.setCursor(0, 50);
    display.println("Btn1 -> IP Screen 2");
  } else {
    display.setTextSize(1);
    display.setCursor(0, 0);
    display.println("SCREEN 2: DEVICE IP");
    display.drawLine(0, 11, 127, 11, SSD1306_WHITE);

    display.setCursor(0, 22);
    display.println("Enter in BioPatch UI:");
    display.setCursor(0, 36);
    display.println(WiFi.localIP().toString());
    display.setCursor(0, 52);
    display.println("Endpoints: /jpg /status");
  }
  display.display();
#endif
}

bool initCamera() {
  camera_config_t config;
  config.ledc_channel = LEDC_CHANNEL_0;
  config.ledc_timer   = LEDC_TIMER_0;
  config.pin_d0       = Y2_GPIO_NUM;
  config.pin_d1       = Y3_GPIO_NUM;
  config.pin_d2       = Y4_GPIO_NUM;
  config.pin_d3       = Y5_GPIO_NUM;
  config.pin_d4       = Y6_GPIO_NUM;
  config.pin_d5       = Y7_GPIO_NUM;
  config.pin_d6       = Y8_GPIO_NUM;
  config.pin_d7       = Y9_GPIO_NUM;
  config.pin_xclk     = XCLK_GPIO_NUM;
  config.pin_pclk     = PCLK_GPIO_NUM;
  config.pin_vsync    = VSYNC_GPIO_NUM;
  config.pin_href     = HREF_GPIO_NUM;
  config.pin_sccb_sda = SIOD_GPIO_NUM;
  config.pin_sccb_scl = SIOC_GPIO_NUM;
  config.pin_pwdn     = PWDN_GPIO_NUM;
  config.pin_reset    = RESET_GPIO_NUM;
  config.xclk_freq_hz = 20000000;
  config.pixel_format = PIXFORMAT_JPEG;

  if (psramFound()) {
    config.frame_size   = FRAMESIZE_VGA; // 640x480: fast & clear for 224x224 CNN input
    config.jpeg_quality = 10;
    config.fb_count     = 2;
    config.grab_mode    = CAMERA_GRAB_LATEST;
  } else {
    config.frame_size   = FRAMESIZE_SVGA;
    config.jpeg_quality = 12;
    config.fb_count     = 1;
    config.grab_mode    = CAMERA_GRAB_WHEN_EMPTY;
  }

  esp_err_t err = esp_camera_init(&config);
  if (err != ESP_OK) {
    Serial.printf("Camera init failed with error 0x%x\n", err);
    return false;
  }

  sensor_t* s = esp_camera_sensor_get();
  if (s != nullptr) {
    s->set_brightness(s, 0);
    s->set_contrast(s, 0);
    s->set_saturation(s, 0);
    s->set_whitebal(s, 1);
    s->set_awb_gain(s, 1);
  }
  return true;
}

// ---------------------------------------------------------------------------
// HTTP HANDLERS
// ---------------------------------------------------------------------------
void handleOptions() {
  sendCorsHeaders();
  server.send(204);
}

void handleRoot() {
  sendCorsHeaders();
  String html = "<!doctype html><html><body style='font-family:sans-serif;'>"
                "<h2>BioPatch ESP32-CAM Sensor</h2>"
                "<p>IP: <code>" + WiFi.localIP().toString() + "</code></p>"
                "<ul>"
                "<li><a href='/jpg'>/jpg</a> — Live JPEG frame</li>"
                "<li><a href='/capture'>/capture</a> — Still JPEG capture</li>"
                "<li><a href='/status'>/status</a> — JSON status</li>"
                "<li><a href='/led?state=toggle'>/led?state=toggle</a> — Toggle LED</li>"
                "</ul></body></html>";
  server.send(200, "text/html", html);
}

void handleStatus() {
  sendCorsHeaders();
  String json = "{";
  json += "\"status\":\"ok\",";
  json += "\"device\":\"biopatch-esp32cam\",";
  json += "\"ip\":\"" + WiFi.localIP().toString() + "\",";
  json += "\"ssid\":\"" + WiFi.SSID() + "\",";
  json += "\"rssi\":" + String(WiFi.RSSI()) + ",";
  json += "\"led\":" + String(ledOn ? "true" : "false");
  json += "}";
  server.send(200, "application/json", json);
}

void handleJpg() {
  sendCorsHeaders();

  // Discard one buffered frame so the browser receives the freshest snapshot
  camera_fb_t* stale = esp_camera_fb_get();
  if (stale) {
    esp_camera_fb_return(stale);
  }

  camera_fb_t* fb = esp_camera_fb_get();
  if (!fb) {
    server.send(500, "text/plain", "Camera capture failed");
    return;
  }

  server.send_P(
    200,
    "image/jpeg",
    reinterpret_cast<const char*>(fb->buf),
    fb->len
  );

  esp_camera_fb_return(fb);
}

void handleLed() {
  sendCorsHeaders();
  String state = server.arg("state");
  state.toLowerCase();

  if (state == "on" || state == "1") {
    setLed(true);
  } else if (state == "off" || state == "0") {
    setLed(false);
  } else {
    setLed(!ledOn);
  }
  drawOledScreen();
  handleStatus();
}

// ---------------------------------------------------------------------------
// SETUP & LOOP
// ---------------------------------------------------------------------------
void setup() {
  Serial.begin(115200);
  Serial.println("\n=== BioPatch AI ESP32-CAM Booting ===");

  pinMode(LED_PIN, OUTPUT);
  setLed(false);
  pinMode(BUTTON1_PIN, INPUT_PULLUP);

#if USE_OLED
  Wire.begin(OLED_SDA, OLED_SCL);
  if (display.begin(SSD1306_SWITCHCAPVCC, OLED_ADDR)) {
    oledReady = true;
    display.clearDisplay();
    display.setTextSize(1);
    display.setTextColor(SSD1306_WHITE);
    display.setCursor(0, 20);
    display.println("BioPatch Connecting...");
    display.display();
  } else {
    Serial.println("OLED not detected on 0x3C (continuing headless).");
  }
#endif

  if (!initCamera()) {
    Serial.println("FATAL: Camera initialization failed. Check ribbon & 5V power.");
    return;
  }

  WiFi.mode(WIFI_STA);
  WiFi.setSleep(false); // Prevent modem-sleep latency on 1.5s snapshot polling
  WiFi.begin(WIFI_SSID, WIFI_PASS);

  Serial.print("Connecting to Wi-Fi: ");
  Serial.println(WIFI_SSID);

  unsigned long startAttempt = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - startAttempt < 20000) {
    delay(400);
    Serial.print(".");
  }
  Serial.println();

  if (WiFi.status() == WL_CONNECTED) {
    Serial.print("Dashboard IP: http://");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("Wi-Fi connection timed out. Check 2.4 GHz SSID/password and reboot.");
  }

  server.on("/", HTTP_GET, handleRoot);
  server.on("/status", HTTP_GET, handleStatus);
  server.on("/jpg", HTTP_GET, handleJpg);
  server.on("/capture", HTTP_GET, handleJpg);
  server.on("/led", HTTP_GET, handleLed);

  server.on("/status", HTTP_OPTIONS, handleOptions);
  server.on("/jpg", HTTP_OPTIONS, handleOptions);
  server.on("/capture", HTTP_OPTIONS, handleOptions);
  server.on("/led", HTTP_OPTIONS, handleOptions);

  server.begin();
  Serial.println("HTTP server started on port 80 (/jpg, /capture, /status, /led).");
  drawOledScreen();
}

void loop() {
  server.handleClient();

  // Button 1: cycle OLED screens (Screen 1 <-> Screen 2)
  bool btn = digitalRead(BUTTON1_PIN);
  if (lastButtonState == HIGH && btn == LOW && (millis() - lastButtonPressMs > 250)) {
    lastButtonPressMs = millis();
    currentScreen = (currentScreen == 1) ? 2 : 1;
    drawOledScreen();
  }
  lastButtonState = btn;
}
