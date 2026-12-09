// Illustrations for the Trades sections (TradeScenes.astro): one 3D diorama per trade or per service, generated in
// Porter as one series (same black plinth, camera and light: new ones are made with image.edit from a picture of the
// series), lime corrected to #DFFE02 and the background flattened to #E8E8E8, so the picture melts into the stage.
// Files: public/img/trades/{name}-2400.webp, {name}.webp (1600 px) and {name}-800.webp, made with
// scripts/trade-scene-art.mjs. The left of each picture stays empty for the headline.
// A page switches to the illustrated layout only when every item of its Trades section has a picture here.
export const SCENES: Record<string, string> = {
  // /web-design-for-tradesmen/ and /pl/strony-dla-fachowcow/: one per trade
  plumber: 'plumber', plumbers: 'plumber',
  builder: 'builder', construction: 'builder',
  electrician: 'electrician', electricians: 'electrician',
  roofer: 'roofer', roofers: 'roofer',
  painter: 'painter',
  handyman: 'handyman',
  // trade pages: one per service
  emergency: 'plumber-emergency',
  boiler: 'plumber',
  bathroom: 'plumber-bathroom',
  eicr: 'electrician-eicr',
  rewires: 'electrician',
  repairs: 'roofer',
  // still to make in Porter (prompts in strategia/ilustracje.md): areas, evChargers, flat, fascias
};

/** True when every item of a Trades section has a picture, so TradePage can switch to the illustrated layout. */
export const hasScenes = (keys: string[]) => keys.every((k) => k in SCENES);
