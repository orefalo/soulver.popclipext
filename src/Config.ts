// #popclip
// name: Soulver
// icon: preserve-color file:soulver.svg
// after: show-result
// identifier: orefalo.popclip.extension.soulver
// description: Evaluate the selection using Soulver 3.app, perform currency and unit conversions.
// note: an expression with = at the end will see its result appended
// keywords: soulver expression converter
// entitlements: [dynamic]

import { parseMoney, parseUnit } from "./parsers.ts";

// this is only run once, at load time
const theNumber = String(Math.floor(Math.random() * 100));

export const options = [
  {
    identifier: "apikey",
    label: "API Key",
    type: "secret",
    description:
      "Obtain an API key from: https://platform.openai.com/account/api-keys",
    app: {
      checkInstalled: true,
      name: "Soulver 3",
      link: "https://soulver.app/",
      bundleIdentifiers: ["app.soulver.appstore.mac", "app.soulver.mac"],
    },
  },
] as const;

export type ExtensionOptions = InferOptions<typeof options>;

const dynActions: PopulationFunction<ExtensionOptions> = (
  input,
  options,
  context,
) => {
  const result = new Array<Action>();

  const curMatch = parseMoney(input.text);
  if (curMatch) {
    const r = curMatch.currency + " " + curMatch.amount;

    result.push({
      icon: "",
      title: "currency:" + r,
      after: "copy-result",
      code: (input) => {
        return r;
      },
    });
  } else {
    const unitMatch = parseUnit(input.text);

    if (unitMatch) {
      const r = unitMatch.value + " " + unitMatch.unit;
      result.push({
        icon: "",
        title: "unit:" + r,
        after: "copy-result",
        code: (input) => {
          return r;
        },
      });
    }
  }
  return result;

  // return [
  //   // {
  //   //   icon: "",
  //   //   //@ts-ignore
  //   //   title: `r1=${input.regexResult[1]} r2=${input.regexResult[2]}`,
  //   //   regex: currencyRegEx,
  //   //   after: "show-result",
  //   //   code: (input, options, context) => {
  //   //     return "non736414o";
  //   //   },
  //   //   // code: (input, options, context) => {
  //   //   //   if (input.regexResult && input.regexResult.length >= 1) {
  //   //   //     const r0 = input.regexResult[0];
  //   //   //     const r1 = input.regexResult[1];
  //   //   //     const r2 = input.regexResult[2];
  //   //   //     popclip.showText(`r0=${r0} r1=${r1} r2=${r2}`);
  //   //   //   }
  //   //   // },
  //   // },
  //   {
  //     icon: "",
  //     //@ts-ignore
  //     title: "currency",
  //     regex: currencyRegEx,
  //     after: "show-result",
  //     code: (input, options, context) => {
  //       return "nnooo";
  //     },
  //   },
  //   {
  //     icon: "",
  //     title: "unit",
  //     regex: unitRegEx,
  //     after: "show-result",
  //     code: (input, options, context) => {
  //       return "poekpwok";
  //     },
  //   },
  // ];
};

const extension: Extension<ExtensionOptions> = {
  actions: dynActions,
};

defineExtension(extension);
