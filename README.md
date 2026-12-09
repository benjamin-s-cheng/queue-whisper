# queue-whisper

A small Express desk that classifies a shop message and drafts a reply. Billing never promises a refund. Outages name the queue, not a cause.

```
npm install
npm start
npm test
```

`POST /messages` with `{ "text": "..." }` returns the intent and the draft. The classifier itself has no Express import, so the tests run without installing anything.

## Framework modules

Express routers live in the desk folder. Each resource keeps its own store and the same refusal policy: no promised refunds, no passwords, no card numbers. The routers mount under `/api`.
