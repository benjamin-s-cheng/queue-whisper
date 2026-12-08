# queue-whisper

A small Express desk that classifies a shop message and drafts a reply. Billing never promises a refund. Outages name the queue, not a cause.

```
npm install
npm start
npm test
```

`POST /messages` with `{ "text": "..." }` returns the intent and the draft. The classifier itself has no Express import, so the tests run without installing anything.
