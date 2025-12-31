// #popclip
// name: Soulver
// icon: preserve-color file:soulver.svg
// after: show-result
// identifier: orefalo.popclip.extension.soulver
// description: Send the selected text to OpenAI's Chat API.
// app: { name: Chat API, link: 'https://platform.openai.com/docs/api-reference/chat' }
// popclipVersion: 4586
// keywords: soulver expression converter
// entitlements: [dynamic]

// this is only run once, at load time
const theNumber = String(Math.floor(Math.random() * 100));

export const actions =  {
  icon: `square ${theNumber}`,
  actions: [
    {
      title: "The Title",
      code: (input) => {
        return `The number is ${theNumber}. Your text is: ${input.text}`;
      },
    },
  ],
};

