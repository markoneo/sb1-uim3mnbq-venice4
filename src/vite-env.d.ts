/// <reference types="vite/client" />

// Google Analytics gtag function
declare function gtag(...args: any[]): void;

// Google Maps API
interface Window {
  google: typeof google;
}