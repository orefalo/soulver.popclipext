// #popclip
// name: Soulver
// icon: preserve-color file:soulver.svg
// after: show-result
// identifier: orefalo.popclip.extension.soulver
// description: Evaluate the selection using Soulver 3.app, perform currency and unit conversions.
// node: an expression with = at the end will see its result appended
// keywords: soulver expression converter
// entitlements: [dynamic]

import { currencyRegEx } from "./parsers";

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
  return [
    {
      icon: "",
      //@ts-ignore
      title: `r1=${input.regexResult[1]} r2=${input.regexResult[2]}`,
      regex: currencyRegEx,
      code: (input, options, context) => {
        if (input.regexResult && input.regexResult.length >= 1) {
          const r0 = input.regexResult[0];
          const r1 = input.regexResult[1];
          const r2 = input.regexResult[2];
          popclip.showText(`r0=${r0} r1=${r1} r2=${r2}`);
        }
      },
    },
  ];
};

const extension: Extension<ExtensionOptions> = {
  actions: dynActions,
};

defineExtension(extension);
