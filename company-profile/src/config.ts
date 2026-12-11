const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export const PROTOTYPE_BASE_URL = 'https://safeikaw-prototype.infy.click';

export const LIVE_COMMAND_URL =
  import.meta.env.VITE_LIVE_COMMAND_URL ||
  (isLocalhost ? 'http://localhost/safeikaw/index.php' : `${PROTOTYPE_BASE_URL}/index.php`);

export const LIVE_CITIZEN_URL =
  import.meta.env.VITE_LIVE_CITIZEN_URL ||
  (isLocalhost ? 'http://localhost/safeikaw/mobile.php' : `${PROTOTYPE_BASE_URL}/mobile.php`);

export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';

export const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'safeikaw.drrm@gmail.com';
