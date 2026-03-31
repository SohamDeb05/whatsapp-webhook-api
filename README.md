# WhatsApp Webhook API

This project is a simple Node.js REST API built with Express. It exposes a `POST /webhook` endpoint that accepts JSON input simulating WhatsApp messages and returns predefined replies.

## Folder Structure

```text
am/
|-- controllers/
|   `-- webhookController.js
|-- routes/
|   `-- webhook.js
|-- utils/
|   `-- logger.js
|-- package.json
|-- README.md
`-- server.js
```

## Features

- `POST /webhook` endpoint
- Accepts JSON input like `{ "message": "Hi" }`
- Returns:
  - `Hi` -> `{ "reply": "Hello" }`
  - `Bye` -> `{ "reply": "Goodbye" }`
  - Anything else -> `{ "reply": "I don't understand" }`
- Logs all incoming messages with timestamps
- Uses `express.json()` middleware
- Runs on port `3000`

## Install Dependencies

```bash
npm install
```

## Run the Server

```bash
npm start
```

The API will run at:

```text
http://localhost:3000
```

## Test with Postman

1. Open Postman.
2. Create a new `POST` request.
3. Set the URL to `http://localhost:3000/webhook`.
4. Go to the `Body` tab.
5. Select `raw` and choose `JSON`.
6. Send one of the following payloads:

```json
{
  "message": "Hi"
}
```

Expected response:

```json
{
  "reply": "Hello"
}
```

Another example:

```json
{
  "message": "Bye"
}
```

Expected response:

```json
{
  "reply": "Goodbye"
}
```

Unknown message example:

```json
{
  "message": "How are you?"
}
```

Expected response:

```json
{
  "reply": "I don't understand"
}
```

## Test with curl

```bash
curl -X POST http://localhost:3000/webhook ^
  -H "Content-Type: application/json" ^
  -d "{\"message\":\"Hi\"}"
```

Response:

```json
{
  "reply": "Hello"
}
```

## Notes

- All incoming messages are logged in the console with timestamps.
- The logger helper is located in `utils/logger.js`.
