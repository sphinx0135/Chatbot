# ChatBot User Guide

## Overview

ChatBot is a desktop application that allows you to chat with local AI models using Ollama.

All AI processing happens locally on your computer. Your conversations and files are not uploaded to external servers.

---

# Installation

## 1. Install Ollama

Download Ollama:

https://ollama.com/

Install it normally.

Verify installation:

```bash
ollama --version
```

---

# 2. Starting Ollama

You don't need to do anything here — ChatBot handles it for you.

When you open ChatBot:

1. It checks that Ollama is installed
2. It checks if the Ollama server is already running
3. If it isn't, ChatBot starts it in the background automatically
4. A loading screen shows the current status until the server is ready

You'll no longer need to open a separate Command Prompt window and run `ollama serve` yourself.

When you close ChatBot, it also shuts down the Ollama server — but only the one it started. If Ollama was already running before you opened ChatBot, it's left alone.

If the loading screen shows an error (for example, Ollama isn't installed), install or fix Ollama and click **Retry** — no need to restart the app.

---

# 3. Installing AI Models

ChatBot does not include AI models.

Models must be downloaded separately.

Models can require several gigabytes of storage.

Browse available models:

https://ollama.com/library

---

## Install a model

Use:

```bash
ollama pull MODEL_NAME
```

Example:

```bash
ollama pull llama3.2
```

After installation, restart ChatBot if the model does not appear.

---

# Recommended Models (by RAM / hardware)

Pick a model that fits the memory you have. As a rough rule: the model file size is a floor, but **running** also needs extra RAM/VRAM for the context window and the app. If a model is slow or fails to load, try a smaller quantized/tag (e.g. `:3b`) or a lighter model.

## Quick guide by system RAM (CPU or no strong GPU)

These are practical starting points for chat/assistants (not vision). Your mileage varies by model tag and quantization.

| Approx. free RAM for Ollama | Suggested starting models (examples) | Notes |
|:---|:---|:---|
| **≤ 6 GB** | `phi3` (e.g. `phi3:mini`), very small `:1b`/`:3b` instruct models | Expect tight memory; keep context (`num_ctx`) modest in Settings. |
| **8 GB** | `phi3`, `llama3.2:3b` (e.g. `ollama pull llama3.2:3b`) | Good balance for many laptops; close heavy apps if swapping. |
| **16 GB** | `llama3.2` (default tag varies), `llama3.2:3b`, `qwen2.5:3b` / small `qwen2.5` variants | Comfortable for general chat and light coding with moderate context. |
| **24–32 GB** | Larger `qwen2.5`, `llama3.x` larger tags you have disk/RAM for, coding-tuned models | Better quality; still watch context length and keep-alive if memory is tight. |
| **32 GB+ / dedicated GPU with enough VRAM** | Larger instruct/coding models that fit in GPU+system memory | GPU usually speeds up generation a lot; if a model spills to CPU it will be slower. |

Prefer smaller tags when in doubt: e.g. `llama3.2:3b`, `qwen2.5:3b`, or models documented as “mini”/small. Check sizes with `ollama list`.

## General Chat

Install (common default):

```bash
ollama pull llama3.2
```

Good for: general questions, writing, coding help, daily conversation. If it feels slow or won’t load, step down to `llama3.2:3b` or `phi3`.

## Lightweight / low-RAM models

```bash
ollama pull phi3
```

Also consider smaller variants/tags of other models (for example `llama3.2:3b`) when memory is limited.

Good for: older/slower machines, **~8 GB RAM** class systems, faster responses at the cost of some capability.

## Vision Models (images)

Vision models need more memory (and often benefit from a GPU). They allow ChatBot to understand images you attach.

Install:

```bash
ollama pull llava
```

Other options:

```bash
ollama pull moondream
```

```bash
ollama pull minicpm-v
```

**RAM/VRAM guidance (rough):** expect higher usage than text-only small models. **8 GB RAM** machines may run only smaller vision models slowly or not at all; **16 GB+ RAM** is easier; a **dedicated GPU with several GB of VRAM** helps noticeably. If images cause out-of-memory errors, use a smaller vision model (e.g. `moondream`) or a machine with more resources.

---

## Managing Models

## View installed models

```bash
ollama list
```

Example:

```
NAME          SIZE
llama3.2      2GB
llava         5GB
```

---

## Remove a model

```bash
ollama rm MODEL_NAME
```

Example:

```bash
ollama rm llama3.2
```

---

# Managing Models

## View installed models

```bash
ollama list
```

Example:

```
NAME          SIZE
llama3.2      2GB
llava         5GB
```

---

## Remove a model

```bash
ollama rm MODEL_NAME
```

Example:

```bash
ollama rm llama3.2
```

---

# Using ChatBot

## Selecting a model

1. Open ChatBot
2. Wait for the loading screen to confirm the Ollama server is running
3. Wait for models to load in the dropdown
4. Select a model
5. Start chatting

---

## Presets and generation settings

The **Settings** panel (gear icon in the top-right) controls how the selected model responds. The **default preset is General** on a fresh setup. Start from a preset and fine-tune from there:

| Preset | Best for | Model suggestion |
|:---|:---|:---|
| General | Everyday conversation | — (keep current) |
| Coding | Writing and reviewing code | `qwen2.5-coder:3b` |
| Designing | UI/UX work and image review | `llava` |
| Custom — Coding · RTX 3050 | Your own tuned configuration | `qwen2.5-coder:3b` |

### How presets work

1. Open Settings
2. Pick a preset from the **Preset** dropdown
3. ChatBot fills in the model, system prompt, and generation options for that style

Presets only select models you have installed. If a preset's suggested model isn't available, it's clearly marked in the **Model** dropdown so you can see the suggestion without ChatBot switching you away from your current model.

### Full configuration

After choosing a preset (or on its own), every setting is editable:

- **Model** — chosen from your installed Ollama models.
- **Temperature** — controls randomness. `0` makes replies deterministic, values toward `2` make them more creative.
- **Context length (tokens)** — `num_ctx`; how much of the recent conversation the model sees. Higher uses more VRAM/RAM.
- **Max tokens** — `num_predict`; caps how long a single reply can be. Leave blank to use the model's default.
- **Keep alive** — `keep_alive`; how long a model stays loaded in memory after replying. `0` unloads it right away, `-1` keeps it loaded until Ollama exits, and values like `5m` or `15m` keep it warm for that long.
- **System prompt** — instructions applied to every new message.

Your settings are saved automatically and restored the next time you open ChatBot.

---

# Sending Images

Vision models support image input.

You can:

- Drag images into the chat box
- Paste images from your clipboard

Examples of vision models:

- llava
- moondream
- minicpm-v

---

# Troubleshooting

## ChatBot is stuck on the loading screen or shows an error

ChatBot tries to start Ollama for you automatically, and the loading text tells you what it's doing at each step. If it shows an error:

- Confirm Ollama is installed and on your system `PATH`:

```bash
ollama --version
```

- Click **Retry** on the loading screen once it's fixed — you don't need to restart ChatBot.

If you'd rather check things manually:

```bash
curl http://localhost:11434/api/tags
```

---

## No models appear

Check installed models:

```bash
ollama list
```

If none are installed:

```bash
ollama pull llama3.2
```

Restart ChatBot.

---

## Slow responses

Performance depends on:

- GPU
- RAM
- Model size
- Context length

Smaller models are faster.

Try:

```bash
ollama pull llama3.2:3b
```

or:

```bash
ollama pull phi3
```

---

# Updating Models

Update a model:

```bash
ollama pull MODEL_NAME
```

Example:

```bash
ollama pull llama3.2
```

---

# Hardware Recommendations

Use the table in **Recommended Models (by RAM / hardware)** as the primary guide. Summary:

## Basic usage (CPU-only or integrated graphics)

- **~8 GB RAM:** prefer small models such as `phi3`, `llama3.2:3b`. Keep **Context length (`num_ctx`)** reasonable in Settings to reduce memory use.
- **4–6 GB RAM:** only very small models are realistic; expect slow responses and possible load failures.

## Better experience

- **16 GB RAM:** good for `llama3.2` (size depends on tag), `llama3.2:3b`, small `qwen2.5` variants, and moderate coding presets.
- **Dedicated GPU:** helps most when the model fits in VRAM; large context still uses memory. If you see swapping or very slow replies, reduce model size or `num_ctx`.

## Vision (image) workloads

- Vision models use more memory than comparable text-only models.
- **16 GB+ RAM** recommended for smoother use; smaller options like `moondream` are easier on limited machines.
- **Dedicated GPU with several GB of VRAM** is ideal for `llava`/larger vision models.

---

# Privacy

ChatBot runs locally using Ollama.

Your:

- conversations
- prompts
- images

remain on your computer unless you manually configure ChatBot to connect to an external service.

No cloud account is required, and your data is not sent anywhere as its run on your local machine.
