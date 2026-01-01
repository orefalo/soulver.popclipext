// TESTS

export const currencyRegEx = new RegExp(
    "^\\s*(?:(?<currency>(?:[A-Z]{1,2}\\$)|[A-Z]{3}|[$€£¥₹₩₽฿₫₺₪₴₦₱])\\s*(?<amount>[+-]?\\d{1,3}(?:[ ,._]\\d{3})*(?:[.,]\\d+)?|[+-]?\\d+(?:[.,]\\d+)?)|(?<amount>[+-]?\\d{1,3}(?:[ ,._]\\d{3})*(?:[.,]\\d+)?|[+-]?\\d+(?:[.,]\\d+)?)\\s*(?<currency>(?:[A-Z]{1,2}\\$)|[A-Z]{3}|[$€£¥₹₩₽฿₫₺₪₴₦₱]))\\s*$",
    "ui",
);

export const unitRegEx = new RegExp(
    String.raw`^\s*(?<value>\d+(?:[.,]\d+)?)(?:\s*)(?<unit>pounds?|lbs?|ounces?|oz|cups?|grams?|g|kilograms?|kilos?|kg|inches|inch|ins?|feet|foot|ft|yards?|yds?|miles?|mi|centimetres?|centimeters?|cm|millimetres?|millimeters?|mm|kilometres?|kilometers?|km?|metres?|meters?|m|°F|°C|°|deg|degrees?|fahrenheit|celsius|celcius)\s*$`,
    "ui",
);

// This handles common cases like 1,23, 1.23, 1,234.56, 1.234,56
function parseLocaleFloat(s) {
    if (typeof s !== "string") return NaN;
    s = s.trim();

    // remove spaces (incl. non‑breaking)
    s = s.replace(/[\s\u00A0]/g, "");

    const lastComma = s.lastIndexOf(",");
    const lastDot = s.lastIndexOf(".");
    const decPos = Math.max(lastComma, lastDot);

    if (decPos !== -1) {
        const intPart = s.slice(0, decPos).replace(/[.,]/g, ""); // remove thousands sep
        const fracPart = s.slice(decPos + 1).replace(/[.,]/g, "");
        s = intPart + "." + fracPart;
    } else {
        s = s.replace(/[.,]/g, ""); // no decimals, just thousands separators
    }

    return Number(s);
}

function parseMoney(s) {
    const m = s.match(currencyRegEx);
    if (m) return { currency: m.groups.currency, amount: m.groups.amount };
}

function parseUnit(s) {
    const m = s.match(unitRegEx);
    if (m) return { value: m.groups.value, unit: m.groups.unit };
}

// ---- your test calls, parameterized ----
for (const input of [
    "EUR 1,234.56",
    "1 234,56 €",
    "$-99.95",
    "NZ$ 100",
    "30 C$",
    "1.135HK$",
]) {
    try {
        const m = parseMoney(input);
        if (m) {
            if (input.indexOf(m.currency) === -1) {
                throw new Error("Currenct parsing problem");
            }
            parseLocaleFloat(m.amount);

            console.log("OK  :", input, "=>", m);
        } else {
            console.log("ERR :'", input, "'=> undefined");
        }
    } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.log("ERR :'", input, "'=>", msg);
    }
}

// those should NOT parse
for (const s of ["HK$", "100", "¥", ""]) {
    const m = parseMoney(s);
    if (m) {
        console.log("ERR :'", s, "'=> undefined");
    }
}

for (const input of [
    "33 celcius",
    "5.5 °C",
    "5,5 °F",
    "55°",
    "55 °",
    "33 deg",
    "1 cup",
    "2 cups",
    "10 gram",
    "10.33 grams",
]) {
    try {
        const m = parseUnit(input);
        if (m) {
            if (input.indexOf(m.unit) === -1) {
                throw new Error("Currenct parsing problem");
            }
            parseLocaleFloat(m.value);

            console.log("OK  :", input, "=>", m);
        } else {
            console.log("ERR :'", input, "'=> undefined");
        }
    } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.log("ERR :'", input, "'=>", msg);
    }
}
