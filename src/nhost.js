// src/nhost.js

import { NhostClient } from '@nhost/react';

// Get configuration from environment variables with fallbacks
const getConfig = () => {
  const subdomain = process.env.REACT_APP_NHOST_SUBDOMAIN || 'bisvcatrrmemfwvskwkf';
  const region = process.env.REACT_APP_NHOST_REGION || 'ap-south-1';
  
  if (!subdomain) {
    console.error('Nhost subdomain is not configured. Please check your environment variables.');
  }
  
  return { subdomain, region };
};

// NhostClient ko configure karein
const nhost = new NhostClient({
  subdomain: getConfig().subdomain,
  region: getConfig().region
});

// Client ko export karein taaki doosri files use kar sakein
export { nhost };