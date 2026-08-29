# 🧠 NeuroAura AI — Adaptive Multi-Sensory Cognitive Health & Neurodiversity Studio

<div align="center">

![NeuroAura AI Banner](https://img.shields.io/badge/NeuroAura%20AI-Neurodiversity%20Studio-a855f7?style=for-the-badge&logo=sparkles&logoColor=white)
![Hacksocial 2026](https://img.shields.io/badge/Hacksocial-2026%20Submission-818cf8?style=for-the-badge&logo=devpost&logoColor=white)
![Multi-Track](https://img.shields.io/badge/Tracks-AI%2FML%20%7C%20Visual%20Design%20%7C%20Lifestyle%20Hacks-2dd4bf?style=for-the-badge)

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Web Speech API](https://img.shields.io/badge/Speech-Web%20Speech%20API-orange?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
[![Web Audio API](https://img.shields.io/badge/Audio-432Hz%20Synthesizer-pink?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

**An adaptive cognitive wellness and executive function studio engineered for neurodivergent minds (ADHD, Autism Spectrum, Dyslexia, and Executive Dysfunction). Combines sensory-adaptive UI themes (Bionic Reading, Calm Sensory Shield, ADHD Dopamine Flow), an AI Executive Dysfunction Task Deconstructor, Web Speech mood analysis, and browser-synthesized binaural focus soundscapes.**

[Key Features](#-2-key-features) • [System Architecture](#-3-system-architecture) • [Live Demo](#-5-quick-start--local-testing) • [How to Test](#-6-how-to-demo--test-in-2-minutes)

</div>

---

## 📌 1. Problem Statement & Social Impact

Over **1.1 billion individuals globally** identify as neurodivergent (ADHD, Autism Spectrum, Dyslexia, Sensory Processing Sensitivity, and Executive Dysfunction):
- **Executive Dysfunction Paralysis:** When facing multi-step goals (cleaning, studying, filing paperwork), the brain's prefrontal dopamine regulation stalls, leading to task paralysis and severe guilt.
- **Sensory Overload & UI Fatigue:** Conventional digital apps are crowded, flashing, and text-dense, triggering sensory meltdowns and cognitive drain.
- **Dyslexia Reading Strain:** Standard fonts and tight letter spacing cause visual crowding and cognitive fatigue during reading.
- **Cognitive Energy ("Spoons") Exhaustion:** Traditional productivity tools enforce rigid 8-hour schedules, ignoring natural circadian energy fluctuations.

**NeuroAura AI** solves this by providing a multi-sensory, dynamic interface that adapts to the user's current cognitive state in real time.

---

## 🌟 2. Key Features

### 1. 🎨 4 Sensory-Adaptive UI Modes (1-Click Switcher)
* 🧘 **Calm Sensory Shield:** Muted palette, eliminates animations, reduces stimulation for autism & sensory overwhelm.
* ⚡ **ADHD Dopamine Micro-Flow:** Gamified micro-rewards, kinetic XP progress, and instant visual validation.
* 📖 **Bionic Dyslexia Font Mode:** High-fixation typography (Lexend) with generous tracking and word spacing.
* 🌙 **Deep Focus Night:** OLED true black background minimizing blue light circadian strain.

### 2. ⚡ AI Executive Dysfunction Task Deconstructor
* Input any daunting goal (e.g. *"Organize messy chaotic room"* or *"Draft 10-page final paper"*).
* AI instantly deconstructs it into 4 frictionless, 2-minute micro-actions with visual progress tracking, dopamine XP rewards, and celebration confetti.

### 3. 🎙️ Web Speech Voice & Overwhelm Check-In Journal
* Zero-judgment voice reflection powered by the native browser **Web Speech API**.
* Real-time emotional state classification (*Calm & Grounded*, *Sensory Overwhelm*, *ADHD Scattered*, *Deep Hyperfocus*, *Mental Fatigue*) with immediate nervous system grounding techniques.

### 4. 🎧 Binaural Bio-Harmonizer & Focus Soundscapes
* Browser-synthesized sound engine utilizing the **Web Audio API**:
  * **432 Hz Alpha Flow:** Isochronic focus waves for prefrontal focus.
  * **Pink Noise Sensory Shield:** Equal-energy noise masking erratic background chatter.
  * **Gentle Forest Rain:** Parasympathetic calming resonance.
  * **Theta Twilight Reset:** Deep decompression after sensory meltdowns.

### 5. 🔋 Circadian Cognitive Battery & "Spoons" Pacing Lab
* Interactive mental energy slider (10% to 100%) dynamically adjusting daily task pacing recommendations according to available neural bandwidth.

### 6. 📑 1-Click Neuro-Wellness Dossier Exporter
* Export daily plans to **Printable Care Cards**, **Structured Markdown**, or **JSON Routine Schemas**.

---

## 🏗️ 3. System Architecture

```mermaid
flowchart TD
    A[User Input: Text, Speech, Sensory Needs] --> B{NeuroAura Adaptive Studio}
    
    B --> C1[Sensory Engine: Calm Shield / ADHD Flow / Bionic Dyslexia / Deep Night]
    B --> C2[AI Executive Task Deconstructor: 2-Min Micro-Steps]
    B --> C3[Voice Mood Journal: Web Speech Sentiment Classifier]
    B --> C4[Binaural Bio-Harmonizer: Web Audio API 432Hz Synthesizer]
    B --> C5[Cognitive Battery: Circadian Spoons Pacing]
    
    C1 & C2 & C3 & C4 & C5 --> D[Unified Neuro-Wellness Command Canvas]
    D --> E[1-Click Exporter: Printable Care Card / Markdown / JSON]
```

---

## 💻 4. Tech Stack

| Component | Technology |
| :--- | :--- |
| **Frontend Framework** | **React 19 + TypeScript** |
| **Styling & Theme Engine** | **Tailwind CSS 3.4** (Soothing Lavender, Bioluminescent Teal & Dark Slate) |
| **Speech-to-Text Stream** | **Web Speech API** (`SpeechRecognition`) |
| **Binaural Audio Synthesis** | **Web Audio API** (`AudioContext`, `OscillatorNode`, `GainNode`) |
| **Visual Effects & XP** | **Canvas-Confetti** + Lucide React Icons |
| **Build & Bundler** | **Vite 6** |

---

## 🚀 5. Quick Start & Local Testing

```bash
# 1. Clone repository
git clone https://github.com/RaghavParasher/NeuroAura-AI.git
cd neuroaura-ai

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open your browser at **`http://localhost:5173`**.

---

## 🧪 6. How to Demo & Test in 2 Minutes

1. **Switch Sensory Modes:** Try clicking **`Calm Sensory Shield`**, **`ADHD Dopamine Flow`**, and **`Bionic Dyslexia Mode`** in the top bar to experience live UI font and color adaptation.
2. **Deconstruct a Daunting Goal:** In the Executive Task Deconstructor, type *"Clean kitchen and wash dishes"* and click **`Deconstruct`**. Check off the 2-minute micro-steps to experience instant confetti dopamine rewards!
3. **Record a Voice Journal Entry:** Click **`Speak Voice Reflection`** or type a feeling (e.g. *"Feeling overwhelmed with multiple tasks"*). Observe the AI emotion classifier and grounding exercise.
4. **Play Binaural Soundscapes:** In the sound harmonizer, click **`Play Soundscape`** on **432 Hz Alpha Flow** to listen to live browser-synthesized focus audio.
5. **Adjust Cognitive Battery:** Slide the mental energy slider in the Spoons Pacing Lab to see dynamic task load advice adapt in real time.
6. **Export Daily Care Card:** Click the download icon in the top navbar to download your formatted `.MD` or printable care card.

---

## 👥 7. Team & Submission Info

* **Hackathon:** [Hacksocial 2026](https://devpost.com)
* **Tracks:** AI/ML Track | Visual Design Track | Lifestyle Hacks Track | Social Good
* **Developer:** **Raghav Parasher** ([GitHub Profile](https://github.com/RaghavParasher))
* **License:** [MIT Open-Source License](LICENSE)
