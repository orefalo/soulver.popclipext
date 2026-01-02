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
import { spawnSync } from "node:child_process";

const install_path = "/Applications/Soulver 3.app";
const soulverCli = `${install_path}/Contents/MacOS/CLI/soulver`;

// This is only run once, at load time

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

const dynActions: PopulationFunction<ExtensionOptions> = (input) => {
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

      const rr = spawnSync(soulverCli, ["arg1"], { encoding: "utf-8" });

      if (rr.status === 0) {
        const soulverResult = rr.stdout.trim();

        result.push({
          icon: "",
          // title: "unit:" + r,
          title: soulverResult,
          after: "copy-result",
          code: (input) => {
            return r;
          },
        });
      }
    }
  }
  return result;
};

const extension: Extension<ExtensionOptions> = {
  actions: dynActions,
};

defineExtension(extension);
