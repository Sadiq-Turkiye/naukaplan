/* The Naukaplan "n" mark, defined once so every instance is the same shape.
   The glyph occupies x 18–162, y 7–173 inside a 180×180 box, so BRAND_MARK_BOX
   is the padded viewBox and BRAND_MARK_TIGHT crops to the glyph itself.
   public/naukaplan-n.svg (the favicon) carries the same path. */
export const BRAND_MARK_PATH = 'M18 173V35a28 28 0 0 1 28-28h88a28 28 0 0 1 28 28v138h-38V45H56v128Z';
export const BRAND_MARK_BOX = '0 0 180 180';
export const BRAND_MARK_TIGHT = '18 7 144 166';
