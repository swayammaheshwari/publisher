---
source: "msg91-help"
title: "AI Action (Media Analysis)"
description: "Use the AI Media Understanding node to analyze images and videos, generating AI-driven summaries, descriptions, and observations. Learn setup steps, supported media, common failures, and best practices."
---

The **AI Media Understanding** node allows the bot to analyze media (images or videos) and generate AI-based insights such as summaries, descriptions, or observations using an AI model.

![Screenshot 2026-02-02 at 5.24.13 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/9tqXzI4DDz8a/a922ff6d-2386-46e8-a3ac-a5b06f29d942_Screenshot 2026-02-02 at 5.24.13 PM.webp>)

![Screenshot 2026-02-02 at 5.25.07 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/9tqXzI4DDz8a/819a3551-bdff-4a0d-8906-382bbcb40568_Screenshot 2026-02-02 at 5.25.07 PM.webp>)

![Screenshot 2026-02-02 at 5.26.23 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/9tqXzI4DDz8a/2001f01d-89f7-4060-981c-8aefbb61a7a5_Screenshot 2026-02-02 at 5.26.23 PM.webp>)

### How It Works

1.  The user provides a **media attachment or media URL**.

2.  The **AI Media Understanding** node sends the media along with the configured prompt to the AI model.

3.  The node returns the AI-generated response on **Success** or triggers **failure** in case of an error.

* * *

### Configuration Steps

1.  Add the **AI Media Understanding** node to the flow.

2.  Enter a **Prompt** (example: _Summarize the media in 3 sentences_).

3.  Provide the **Media URL** (static or via variable).

4.  Select the **AI Model based on your convenience** (e.g., `gemini-2.0-flash`).

5.  Add a valid **Google Gemini API Key.**

6.  Connect the **Success** and **Fail** paths to the next nodes.

* * *

### Supported Media

*   Images (JPG, PNG, etc.)

*   Videos (maximum duration: **60 minutes**)

* * *

### Common Failure Reasons

*   Media URL is missing or not publicly accessible

*   Invalid or missing API key

*   Unsupported media format

*   Video exceeds 60-minute limit

* * *

### Best Practices

*   Ensure media URLs are **publicly accessible**

*   Use clear and specific prompts
