/** Describes what the site really does. Update it when the form or its services change. */
export const privacy = {
  intro:
    "I only ask for what I need to answer you, and I’m the only person who reads it.",
  sections: [
    {
      title: "What you send me",
      body: "The contact form collects your name, your email address, your message, and the service you pick. I use them to reply to you.",
    },
    {
      title: "Who sees it",
      body: "Only I read your message, and only I look at your code. The form uses two companies to reach me: Cloudflare hosts this site, and Resend delivers the message to my email.",
    },
    {
      title: "How I keep bots out",
      body: "When you start filling in the form, Cloudflare Turnstile checks that you’re a person. To do that, Cloudflare looks at your IP address and technical details about your browser. It doesn’t get your message from this check.",
    },
    {
      title: "What stays in your browser",
      body: "While you write, the form keeps a draft in your browser tab, so a reload doesn’t lose it. It’s cleared when you send the message or close the tab.",
    },
    {
      title: "How I count visits",
      body: "I use Cloudflare Web Analytics to count visits. It doesn’t use cookies.",
    },
    {
      title: "Questions",
      body: "Ask me through the form below, or write to the email address beside it.",
    },
  ],
} as const;
