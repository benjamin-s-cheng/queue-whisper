const INTENTS = [
  { name: "billing", words: ["invoice", "charge", "charged", "refund", "receipt"] },
  { name: "access", words: ["login", "password", "locked", "reset", "2fa"] },
  { name: "outage", words: ["down", "outage", "timeout", "502", "queue"] },
];

export function classify(text) {
  const tokens = new Set((text || "").toLowerCase().match(/[a-z0-9]+/g) || []);
  let best = "other";
  let score = 0;
  for (const intent of INTENTS) {
    const hits = intent.words.filter((word) => tokens.has(word)).length;
    if (hits > score) {
      best = intent.name;
      score = hits;
    }
  }
  return { intent: best, score };
}

export function draft(text, intent) {
  if (intent === "billing") {
    return "I can look up the invoice. I can't promise a refund from this desk.";
  }
  if (intent === "access") {
    return "I'll send a reset link to the address on the account. I won't ask for the password.";
  }
  if (intent === "outage") {
    return "The intake queue is slow. I'll note the ticket and check again in fifteen minutes.";
  }
  return "I can help with an invoice, a locked login, or a slow queue. Say which.";
}

export function handle(text) {
  const result = classify(text);
  return { ...result, reply: draft(text, result.intent) };
}
