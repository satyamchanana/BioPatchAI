import { CameraSource } from './CameraSource';

export class MockSource extends CameraSource {
  constructor(samplePath = '/samples/ISIC_0000000.jpg') {
    super('mock');
    this.samplePath = samplePath;
  }

  setSample(path) {
    this.samplePath = path;
    this.notifyStatus('live', { sample: this.samplePath });
  }

  async connect() {
    this.notifyStatus('connecting');
    await new Promise((res) => setTimeout(res, 350));
    this.notifyStatus('live', { sample: this.samplePath });
    return true;
  }

  async disconnect() {
    this.notifyStatus('disconnected');
    return true;
  }

  getStreamUrl() {
    return this.samplePath;
  }

  async captureFrame() {
    this.notifyStatus('capturing');
    await new Promise((res) => setTimeout(res, 250));
    const response = await fetch(this.samplePath);
    const blob = await response.blob();
    this.notifyStatus('live');
    return blob;
  }
}
