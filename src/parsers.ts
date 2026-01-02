const currencyRegEx = new RegExp(
  String.raw`^\s*(?:(?<currency>(?:[A-Z]{1,2}\$)|[A-Z]{3}|[$€£¥₹₩₽฿₫₺₪₴₦₱])\s*(?<amount>[+-]?\d{1,3}(?:[ ,._]\d{3})*(?:[.,]\d+)?|[+-]?\d+(?:[.,]\d+)?)|(?<amount>[+-]?\d{1,3}(?:[ ,._]\d{3})*(?:[.,]\d+)?|[+-]?\d+(?:[.,]\d+)?)\s*(?<currency>(?:[A-Z]{1,2}\$)|[A-Z]{3}|[$€£¥₹₩₽฿₫₺₪₴₦₱]))\s*$`,
  "ui",
);

const unitRegEx = new RegExp(
  String.raw`^\s*(?<value>\d+(?:[.,]\d+)?)(?:\s*)(?<unit>pounds?|lbs?|ounces?|oz|cups?|grams?|g|kilograms?|kilos?|kg|inches|inch|ins?|feet|foot|ft|yards?|yds?|miles?|mi|centimetres?|centimeters?|cm|millimetres?|millimeters?|mm|kilometres?|kilometers?|km?|metres?|meters?|m|'|"|°F|°C|°|deg|degrees?|fahrenheit|celsius|celcius)\s*$`,
  "ui",
);

export function parseMoney(s) {
  const m = s.match(currencyRegEx);
  if (m) return { currency: m.groups.currency, amount: m.groups.amount };
}

export function parseUnit(s) {
  const m = s.match(unitRegEx);
  if (m) return { value: m.groups.value, unit: m.groups.unit };
}
