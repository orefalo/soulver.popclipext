// #popclip dynamic example
// { name: Dynamic Title, entitlements: [dynamic], lang: js, module: true }
export const actions: PopulationFunction = (input, options, context) => {
  return [{
    title: `<${input.text.slice(0, 10)}>`,
    code: (input, options, context) => {
      popclip.showText("Hi from Action");
    },
  }];
};