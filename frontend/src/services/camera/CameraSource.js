/**
 * CameraSource Interface / Abstract Base Class
 *
 * Provides a unified abstraction for all image acquisition sources:
 * - MockSource (bundled dermoscopy samples)
 * - FileUploadSource (file picker + laptop webcam)
 * - Esp32CamSource (round 2 ESP32-CAM MJPEG stream & still capture)
 */

export class CameraSource {
  constructor(name = 'generic') {
    this.name = name;
    this.status = 'disconnected'; // 'disconnected' | 'connecting' | 'live' | 'error'
    this.listeners = [];
  }

  onStatusChange(callback) {
    this.listeners.push(callback);
    callback(this.status);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  notifyStatus(status, details = null) {
    this.status = status;
    this.listeners.forEach((callback) => callback(status, details));
  }

  async connect() {
    throw new Error('connect() must be implemented by CameraSource subclass');
  }

  async disconnect() {
    throw new Error('disconnect() must be implemented by CameraSource subclass');
  }

  getStreamUrl() {
    return null;
  }

  async captureFrame() {
    throw new Error('captureFrame() must be implemented by CameraSource subclass');
  }
}
