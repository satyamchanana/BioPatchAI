import { CameraSource } from './CameraSource';
import { getConfig } from '../config';

/**
 * Esp32CamSource (Hardware Integration)
 *
 * Connects to ESP32-CAM via:
 * 1. Vite Development Proxy (/esp32-proxy) - Guarantees zero CORS/PNA blocks
 * 2. Direct browser Image testing
 * 3. Direct fetch fallback
 */
export class Esp32CamSource extends CameraSource {
  constructor(deviceUrl = null) {
    super('esp32');
    const config = getConfig();
    this.deviceUrl = this.normalizeUrl(deviceUrl || config.deviceUrl || 'http://10.109.117.72');
    this.detectedEndpoint = '/jpg';
    this.useProxy = true; // Use Vite /esp32-proxy to guarantee CORS compliance
  }

  normalizeUrl(url) {
    if (!url) return 'http://10.109.117.72';
    let clean = url.trim().replace(/\/+$/, '');
    if (!clean.startsWith('http://') && !clean.startsWith('https://')) {
      clean = `http://${clean}`;
    }
    return clean;
  }

  setDeviceUrl(url) {
    this.deviceUrl = this.normalizeUrl(url);
  }

  /**
   * Returns a snapshot URL with timestamp cache-busting.
   */
  getSnapshotUrl() {
    const timestamp = Date.now();
    const targetUrl = `${this.deviceUrl}${this.detectedEndpoint}?_t=${timestamp}`;
    if (this.useProxy) {
      return `/esp32-proxy?url=${encodeURIComponent(targetUrl)}`;
    }
    return targetUrl;
  }

  getDirectSnapshotUrl() {
    return `${this.deviceUrl}${this.detectedEndpoint}?_t=${Date.now()}`;
  }

  getStreamUrl() {
    return this.getSnapshotUrl();
  }

  /**
   * Tests if an image URL can be loaded into an HTML Image element (immune to CORS blocks)
   */
  testImageLoad(url) {
    return new Promise((resolve) => {
      const img = new Image();
      const timer = setTimeout(() => {
        img.src = '';
        resolve(false);
      }, 3500);

      img.onload = () => {
        clearTimeout(timer);
        resolve(true);
      };

      img.onerror = () => {
        clearTimeout(timer);
        resolve(false);
      };

      img.src = url;
    });
  }

  /**
   * Tests device connectivity across Vite proxy, direct Image load, and fetch.
   */
  async testConnection() {
    const endpointsToTry = ['/jpg', '/capture', '/status'];

    // 1. Test via Vite /esp32-proxy (most reliable for fetch & canvas capture)
    for (const ep of endpointsToTry) {
      try {
        const testTarget = `${this.deviceUrl}${ep}?_cb=${Date.now()}`;
        const proxyUrl = `/esp32-proxy?url=${encodeURIComponent(testTarget)}`;
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const res = await fetch(proxyUrl, { signal: controller.signal });
        clearTimeout(timeoutId);

        if (res.ok) {
          this.detectedEndpoint = ep === '/status' ? '/jpg' : ep;
          this.useProxy = true;
          return {
            success: true,
            mode: 'proxy',
            endpoint: this.detectedEndpoint,
            message: `Connected successfully to ESP32-CAM at ${this.deviceUrl} (via BioPatch Relay)`,
          };
        }
      } catch {
        // Try next
      }
    }

    // 2. Test via direct Image loading (for browser display)
    for (const ep of ['/jpg', '/capture']) {
      const directUrl = `${this.deviceUrl}${ep}?_cb=${Date.now()}`;
      const imgLoaded = await this.testImageLoad(directUrl);
      if (imgLoaded) {
        this.detectedEndpoint = ep;
        this.useProxy = false;
        return {
          success: true,
          mode: 'direct',
          endpoint: ep,
          message: `Connected directly to ESP32-CAM at ${this.deviceUrl}${ep}`,
        };
      }
    }

    return {
      success: false,
      message: `Unable to connect to ESP32-CAM at ${this.deviceUrl}. Ensure your laptop can open ${this.deviceUrl}/jpg in a browser tab.`,
    };
  }

  async connect() {
    this.notifyStatus('connecting');
    const test = await this.testConnection();
    if (test.success) {
      this.notifyStatus('live', {
        snapshotUrl: this.getSnapshotUrl(),
        endpoint: this.detectedEndpoint,
      });
      return true;
    } else {
      this.notifyStatus('error', { message: test.message });
      return false;
    }
  }

  async disconnect() {
    this.notifyStatus('disconnected');
    return true;
  }

  /**
   * Captures the current camera frame as a binary JPEG Blob for AI analysis.
   */
  async captureFrame() {
    this.notifyStatus('capturing');
    const targetUrl = this.getSnapshotUrl();

    try {
      const res = await fetch(targetUrl);
      if (!res.ok) throw new Error(`Snapshot capture returned HTTP ${res.status}`);
      const blob = await res.blob();
      this.notifyStatus('live');
      return blob;
    } catch (err) {
      // Fallback: try direct snapshot if proxy failed
      try {
        const directUrl = this.getDirectSnapshotUrl();
        const fallbackRes = await fetch(directUrl);
        if (fallbackRes.ok) {
          const blob = await fallbackRes.blob();
          this.notifyStatus('live');
          return blob;
        }
      } catch {
        // Fall through
      }
      this.notifyStatus('error', { message: `Capture failed: ${err.message}` });
      throw err;
    }
  }
}
