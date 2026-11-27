# ChatBot

A lightweight Windows desktop chat interface for Ollama.

ChatBot provides a simple and modern way to interact with locally hosted AI models. Built with Electron, it connects directly to your local Ollama server so you can chat privately on your own hardware without relying on cloud services.

Unlike many Ollama frontends, ChatBot focuses on simplicity. It automatically manages the Ollama server for you, so after installing Ollama and downloading a model, you can simply launch ChatBot and start chatting.

> Made mostly for fun — I got tired of Ollama frontends that need a complicated setup or a heavy app just to send a chat message, so I built the simple interface I actually wanted.

---

## Why ChatBot?

Many Ollama interfaces are designed for advanced users and include a wide range of features and configuration options.

ChatBot takes a different approach. It focuses on providing a clean, lightweight desktop experience with minimal setup, allowing you to start chatting with your local AI models in just a few minutes.

---

## Screenshots

| Main Interface | Chat Conversation | Settings |
|:---:|:---:|:---:|
| ![ChatBot main interface](images/home.png) | ![ChatBot chat window](images/chat.png) | ![ChatBot settings](images/settings.png) |

---

## Features

- Local AI chat powered by Ollama (Windows desktop app)
- Automatically starts and stops the Ollama server (only stops the instance the app started)
- Live startup/status messaging while connecting to Ollama
- Automatic detection of installed models
- Persistent conversation history (sidebar/history) and “New chat”
- Streaming responses
- Markdown-formatted responses
- Syntax-highlighted code blocks with one-click copy
- Copy any assistant response
- Stop generation while a response is streaming
- Starter prompt chips on the empty state
- Custom system prompt and adjustable temperature
- Generation presets (default: **General**; also Coding, Designing, plus a Custom example) that only use models you have installed
- Installed-model selection in Settings (presets suggest models; unavailable suggestions are clearly indicated)
- Full generation control: context length (`num_ctx`), max tokens (`num_predict`), and keep-alive (`keep_alive`)
- Vision model support (e.g. `llava`)
- Drag-and-drop image uploads and clipboard image pasting
- Configurable Ollama endpoint in Settings
- Settings persistence between sessions (endpoint, preset, model choice, prompt, generation options, code block style toggle)
- Lightweight desktop interface; no cloud dependency when using a local Ollama server

---

## Downloads

Download the latest Windows installer from the [GitHub Releases](https://github.com/sphinx0135/Chatbot/releases) page.

The installer includes everything required to run ChatBot.

Before using ChatBot, make sure you have:
- Ollama installed
- At least one Ollama model downloaded

For developers who want to modify the application, see the source installation instructions below.

---

## Requirements

- Windows 10 or later
- Ollama installed
- At least one downloaded model

Download Ollama:

https://ollama.com/

You do **not** need to run `ollama serve` manually.

When ChatBot launches, it automatically:

1. Checks whether Ollama is installed.
2. Detects whether the Ollama server is already running.
3. Starts the server if necessary.
4. Waits until it's ready while displaying live status updates.

If ChatBot started the server, it shuts it down when the application closes. If Ollama was already running before ChatBot launched, it leaves it running.

Download a model:

```bash
ollama pull llama3.2
```

For image understanding:

```bash
ollama pull llava
```

---

## Installation

### Run from Source

Install Node.js:

https://nodejs.org/

Clone the repository:

```bash
git clone https://github.com/sphinx0135/Chatbot.git
cd Chatbot
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm start
```

---

## Building

Build the application:

```bash
npm run build
```

The generated files will appear in:

```text
dist/
```

Depending on your build configuration, this may include:

- Windows installer (`Setup.exe`)
- Portable executable (`.exe`)

---

## Project Structure

```text
ChatBot/
│
├── chatbot.html
├── chatbot.css
├── chatbot.js
├── loading.js
│
├── main.js
├── preload.js
├── package.json
│
└── dist/
```

---

## Configuration

By default, ChatBot connects to:

```text
http://localhost:11434
```

The endpoint can be changed from **Settings** if you want to connect to a different Ollama server.

### Presets and generation settings

The **Settings** panel groups everything that affects how a model replies. The **default preset is General** (on a fresh setup). Start from a preset and fine-tune from there:

| Preset | Best for | Model suggestion |
|:---|:---|:---|
| General (default) | Everyday conversation | — (keep current) |
| Coding | Writing and reviewing code | `qwen2.5-coder:3b` |
| Designing | UI/UX work and image review | `llava` |
| Custom — Coding · RTX 3050 | Example tuned setup | `qwen2.5-coder:3b` |

Picking a preset fills in the model, system prompt, and generation options. Presets only ever use models that are already installed — if a suggested model isn't available it's shown as such in the model dropdown rather than forcing a switch.

Beyond presets, every option is fully editable:

- **Model** — chosen from your installed Ollama models.
- **Temperature** — randomness of the output (`0` = deterministic, `2` = very random).
- **Context length** — `num_ctx`, how many tokens of recent conversation are sent to the model.
- **Max tokens** — `num_predict`, the limit for a single reply (blank = model default).
- **Keep alive** — `keep_alive`, how long the model stays loaded in memory after replying (`0` unloads immediately, `-1` keeps it until Ollama exits).
- **System prompt** — instructions applied to every new message.
- **Code block style** — toggle code block presentation in Settings (persists between sessions).

---

## Troubleshooting

### Stuck on the loading screen

ChatBot displays exactly what it's doing while starting Ollama. If an error occurs, a **Retry** button will appear.

Common causes include:

- Ollama isn't installed.
- The `ollama` command isn't available in your system PATH.
- Another application is already using port `11434`.

Check installed models:

```bash
ollama list
```

### No models appear

Install a model:

```bash
ollama pull llama3.2
```

Restart ChatBot if necessary.

### Connection errors

Verify that Ollama is responding:

```bash
curl http://localhost:11434/api/tags
```

If the request fails while ChatBot is running, verify your Ollama configuration or the endpoint configured in ChatBot.

---

## Documentation

See **USER_GUIDE.md** for:

- Installation walkthrough
- Recommended models
- Usage guide
- Troubleshooting
- Hardware recommendations

---

## License

This project is licensed under the MIT License.
