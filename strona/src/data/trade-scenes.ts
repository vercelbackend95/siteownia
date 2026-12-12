// Illustrations for the Trades sections (TradeScenes.astro): one 3D diorama per trade or per service, generated in
// Porter as one series (same black plinth, camera and light: new ones are made with image.edit from a picture of the
// series), lime corrected to #DFFE02 and the background flattened to #E8E8E8, so the picture melts into the stage.
// Files: public/img/trades/{name}-2400.webp, {name}.webp (1600 px) and {name}-800.webp, made with
// scripts/trade-scene-art.mjs. The left of each picture stays empty for the headline.
// Pages use the illustrated layout when every item has `how` and `job` lines; an item without a picture here shows an
// empty stage until its diorama is added.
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
  evChargers: 'electrician-ev',
  flat: 'roofer-flat',
  fascias: 'roofer-fascias',
  areas: 'areas', // Towns you cover, shared by every trade page
};

