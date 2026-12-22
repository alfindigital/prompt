// Single source for the first-visit explanation. The same text is rendered in
// the page (React) and in the FAQPage JSON-LD (Base.astro), so they never drift.

export const INTRO = {
  whatTitle: "What Promptly does",
  whatText:
    "Promptly is a prompt library that runs in your browser. Save the prompts you use again and again, sort them with tags and nested categories, and find them fast with search or the command palette (Ctrl or Cmd plus K). Add {{variables}} to a prompt and Promptly asks you to fill them in before you copy. Each prompt keeps a version history, and you can export your whole library as a JSON backup.",
  stepsTitle: "How to use it",
  steps: [
    "Click Add your first prompt, or Load starter pack to begin with examples.",
    "Write a title and the prompt text. Mark the parts that change with {{placeholders}}. Add tags or a category.",
    "Search, or press Ctrl or Cmd plus K, to find a prompt later.",
    "Copy it, fill in the variables if there are any, and paste it into your AI tool. You can also open it in ChatGPT or Claude.",
  ],
  dataTitle: "Where your data is stored",
  dataText:
    "Your prompts are saved in this browser's local storage on this device. Promptly has no account and does not upload your prompts. Only when you press Open in ChatGPT or Claude does that prompt go to the site you chose, inside the link. Clearing site data, or switching browser or device, removes access to them, so export a backup now and then.",
  faqTitle: "Questions",
  faq: [
    {
      q: "Is Promptly free?",
      a: "Yes. Promptly is completely free with no sign-up. Your prompts are stored locally in your browser.",
    },
    {
      q: "Where are my prompts stored?",
      a: "Everything is saved in your browser's local storage. Promptly has no server that receives them. If you press Open in ChatGPT or Claude, that prompt is sent to the site you chose. Export a backup any time to move between devices.",
    },
    {
      q: "Can I use variables in prompts?",
      a: "Yes. Add {{placeholders}} to any prompt and Promptly will ask you to fill them in before copying.",
    },
    {
      q: "Does it work offline?",
      a: "Yes. After your first visit, a service worker keeps the app on your device, so it opens without a connection. You can also install it from your browser as an app.",
    },
    {
      q: "How do I move my prompts to another device?",
      a: "Use Export backup to download a JSON file, then import that file on the other device. You can also import loose prompts from Markdown or plain text.",
    },
    {
      q: "Is a share link private?",
      a: "No. A share link carries the whole prompt inside the web address. It is encoded, not encrypted, so anyone with the link can read it. Do not share secrets this way.",
    },
  ],
} as const;
