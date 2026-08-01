export const PIAZZALE_ROMA = { lat: 45.4375, lng: 12.3194 };
export const TRONCHETTO = { lat: 45.4407, lng: 12.3052 };
export const VENICE_MARCO_POLO_AIRPORT = { lat: 45.5053, lng: 12.3519 };

// Piazzale Roma parking/meeting area polygon (blue zone on map)
export const PIAZZALE_ROMA_PARKING: { lat: number; lng: number }[] = [
  { lat: 45.4387, lng: 12.3172 },
  { lat: 45.4389, lng: 12.3195 },
  { lat: 45.4383, lng: 12.3210 },
  { lat: 45.4373, lng: 12.3213 },
  { lat: 45.4363, lng: 12.3207 },
  { lat: 45.4360, lng: 12.3192 },
  { lat: 45.4364, lng: 12.3176 },
  { lat: 45.4375, lng: 12.3170 },
  { lat: 45.4387, lng: 12.3172 },
];

export const VENICE_RESTRICTED_ZONE: { lat: number; lng: number }[] = [
  // Starting from the northwest corner near the train station/canal
  { lat: 45.4440, lng: 12.3210 },
  // North along the Grand Canal area
  { lat: 45.4470, lng: 12.3230 },
  // Northeast - Cannaregio area
  { lat: 45.4490, lng: 12.3280 },
  { lat: 45.4500, lng: 12.3340 },
  // North shore of Venice
  { lat: 45.4490, lng: 12.3420 },
  { lat: 45.4480, lng: 12.3500 },
  // Northeast corner - Fondamente Nove area
  { lat: 45.4470, lng: 12.3560 },
  { lat: 45.4450, lng: 12.3600 },
  // Eastern tip - Castello area
  { lat: 45.4430, lng: 12.3650 },
  { lat: 45.4400, lng: 12.3680 },
  // Southeast - approaching Sant'Elena
  { lat: 45.4370, lng: 12.3670 },
  { lat: 45.4340, lng: 12.3640 },
  // South shore - San Marco / Dorsoduro
  { lat: 45.4310, lng: 12.3580 },
  { lat: 45.4290, lng: 12.3500 },
  // Giudecca north shore
  { lat: 45.4280, lng: 12.3420 },
  { lat: 45.4275, lng: 12.3350 },
  // Southwest - approaching Giudecca west
  { lat: 45.4280, lng: 12.3280 },
  { lat: 45.4300, lng: 12.3230 },
  // West side - Santa Croce (excluding Piazzale Roma)
  { lat: 45.4330, lng: 12.3215 },
  { lat: 45.4360, lng: 12.3205 },
  // Back to start (excluding Piazzale Roma at 45.4375, 12.3194)
  { lat: 45.4400, lng: 12.3200 },
  { lat: 45.4440, lng: 12.3210 },
];

// Islands that are also not car-accessible
export const MURANO_ZONE: { lat: number; lng: number }[] = [
  { lat: 45.4600, lng: 12.3450 },
  { lat: 45.4600, lng: 12.3620 },
  { lat: 45.4540, lng: 12.3620 },
  { lat: 45.4540, lng: 12.3450 },
  { lat: 45.4600, lng: 12.3450 },
];

export const BURANO_ZONE: { lat: number; lng: number }[] = [
  { lat: 45.4880, lng: 12.4150 },
  { lat: 45.4880, lng: 12.4250 },
  { lat: 45.4830, lng: 12.4250 },
  { lat: 45.4830, lng: 12.4150 },
  { lat: 45.4880, lng: 12.4150 },
];

export const LIDO_ZONE: { lat: number; lng: number }[] = [
  { lat: 45.4280, lng: 12.3550 },
  { lat: 45.4280, lng: 12.3800 },
  { lat: 45.3900, lng: 12.3800 },
  { lat: 45.3900, lng: 12.3550 },
  { lat: 45.4280, lng: 12.3550 },
];

export const GIUDECCA_ZONE: { lat: number; lng: number }[] = [
  { lat: 45.4290, lng: 12.3180 },
  { lat: 45.4290, lng: 12.3560 },
  { lat: 45.4240, lng: 12.3560 },
  { lat: 45.4240, lng: 12.3180 },
  { lat: 45.4290, lng: 12.3180 },
];
