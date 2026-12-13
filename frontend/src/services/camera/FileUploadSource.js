import { CameraSource } from './CameraSource';

export class FileUploadSource extends CameraSource {
  constructor() {
    super('upload');
    this.currentBlob = null;
    this.previewUrl = null;
    this.mediaStream = null;
    this.isWebcamActive = false;
  }

  async connect() {
    this.notifyStatus('live');
    return true;
  }

  async disconnect() {
    this.stopWebcam();
    if (this.previewUrl && this.previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(this.previewUrl);
    }
    this.currentBlob = null;
    this.previewUrl = null;
    this.notifyStatus('disconnected');
    return true;
  }

  setFile(file) {
    if (!file) {
      throw new Error('No file provided.');
    }
    if (!file.type.startsWith('image/')) {
      throw new Error('Invalid file format. Please select a JPG or PNG skin lesion image.');
    }
    if (file.size > 15 * 1024 * 1024) {
      throw new Error('Image exceeds 15 MB limit. Please choose a smaller photo.');
    }

    this.stopWebcam();
    this.currentBlob = file;
    this.previewUrl = URL.createObjectURL(file);
    this.notifyStatus('live', { previewUrl: this.previewUrl });
    return this.previewUrl;
  }

  async startWebcam(videoElement) {
    try {
      this.notifyStatus('connecting');
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      if (videoElement) {
        videoElement.srcObject = this.mediaStream;
        await videoElement.play();
      }
      this.isWebcamActive = true;
      this.notifyStatus('live', { mode: 'webcam' });
      return true;
    } catch (err) {
      this.notifyStatus('error', { message: 'Webcam access denied or unavailable: ' + err.message });
      throw err;
    }
  }

  stopWebcam() {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }
    this.isWebcamActive = false;
  }

  getStreamUrl() {
    return this.previewUrl;
  }

  async captureFrame(videoElement) {
    if (this.isWebcamActive && videoElement) {
      const canvas = document.createElement('canvas');
      canvas.width = videoElement.videoWidth || 640;
      canvas.height = videoElement.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);

      return new Promise((resolve) => {
        canvas.toBlob((blob) => {
          this.currentBlob = blob;
          resolve(blob);
        }, 'image/jpeg', 0.92);
      });
    }

    if (this.currentBlob) {
      return this.currentBlob;
    }

    throw new Error('No image loaded. Please upload a photo or activate the camera.');
  }
}
