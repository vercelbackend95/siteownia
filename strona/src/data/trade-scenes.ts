// Illustrations for the Trades section (TradeScenes.astro): one 3D diorama per trade, generated in Porter as one series
// (same black plinth, camera and light), lime corrected to #DFFE02 and the background flattened to #E8E8E8, so the
// picture melts into the stage. Files: public/img/trades/{name}.webp (1200 px) and {name}-720.webp. The left of each
// picture stays empty for the headline.
export const SCENES: Record<string, string> = {
  plumber: 'plumber', plumbers: 'plumber',
  builder: 'builder', construction: 'builder',
  electrician: 'electrician', electricians: 'electrician',
  roofer: 'roofer', roofers: 'roofer',
  painter: 'painter',
  handyman: 'handyman',
};

/** True when every item of a Trades section has a picture, so TradePage can switch to the illustrated layout. */
export const hasScenes = (keys: string[]) => keys.every((k) => k in SCENES);
