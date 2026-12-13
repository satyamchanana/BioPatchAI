// Centralized configuration for BioPatch frontend, hardware device, and API backend

const DEFAULT_DEVICE_URL = import.meta.env.VITE_DEVICE_URL || 'http://10.109.117.72';
const DEFAULT_API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export const getConfig = () => {
  const customDeviceUrl = localStorage.getItem('biopatch_device_url');
  const customApiUrl = localStorage.getItem('biopatch_api_url');
  const customUseMock = localStorage.getItem('biopatch_use_mock');

  return {
    deviceUrl: customDeviceUrl || DEFAULT_DEVICE_URL,
    apiUrl: customApiUrl || DEFAULT_API_URL,
    useMock: customUseMock === 'true', // Defaults to FALSE (real hardware / real backend mode)
    streamPort: 80,
    captureEndpoint: '/jpg',
    streamEndpoint: '/jpg',
  };
};

export const setConfig = ({ deviceUrl, apiUrl, useMock }) => {
  if (deviceUrl !== undefined) localStorage.setItem('biopatch_device_url', deviceUrl);
  if (apiUrl !== undefined) localStorage.setItem('biopatch_api_url', apiUrl);
  if (useMock !== undefined) localStorage.setItem('biopatch_use_mock', String(useMock));
};
