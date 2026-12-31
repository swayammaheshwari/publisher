---
source: "msg91-help"
title: "How to Configure and Access Recordings Using the Record Node in Voice"
description: "Learn how the Record Node in MSG91 Voice records caller messages during a call flow, with options for Max Time, Key Interrupt, and Silence, and how to access recordings via Voice Logs or webhooks."
---

The **Record Node** in MSG91 Voice allows you to record voice messages during a call flow. It helps capture audio responses from users, which can be accessed later through Voice Logs or webhooks.

When the call flow reaches the Record Node, a beep sound is played to indicate that the recording has started.

The recording continues until one of the following conditions is met:

* The user presses the **#** key.

* The user remains silent for the configured duration.

* The recording reaches the maximum configured time.

Based on the condition that stops the recording, the corresponding connected flow is executed.

### How to Configure the Record Node

Follow these steps to configure the Record Node in your IVR flow:

1. Open your **Voice Flow Configuration**.

2. Drag and drop the **Record Node** into the flow builder.

![Screenshot 2026-11-25 at 11.13.27 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/HbvuwGZ2WAyp/e4109d94-89fe-4fcf-a269-5caf50ebf1a4_Screenshot 2026-11-25 at 11.13.27 PM.webp>)

3. Connect the node to the required flow as per your business requirements.

4. Configure the available parameters.

5. Click **Save** to apply the configuration.

### Record Node Configuration Options

The Record Node provides three configuration options:

#### 1. Max Time:

The **Max Time** parameter defines the maximum duration for which a user can record a voice message. Once the recording reaches the configured maximum duration, it automatically stops, and the flow connected to the **Max Time** output is executed.

#### 2. Key Interrupt:

The **Key Interrupt** option allows users to stop the recording manually by pressing the **#** key.\
Once the user presses **#**:

* The recording stops immediately.

* The flow connected to the **Key Interrupt** output is executed.

**Note:** Only the **#** key is supported for Key Interrupt. Other keypad keys are not supported.

#### 3. Silence:

The **Silence** option determines how long the system should wait when no voice or sound is detected during recording. By default, the silence duration is set to **7 seconds**.

If no response or sound is detected within the configured duration:

* The recording stops automatically.

* The flow connected to the **Silence** output is executed.

### How to Access Recorded Messages

Once a recording is completed, you can access the recorded audio through the following three methods:

#### 1. Access Recordings Through Voice Logs:

The recorded audio file is available in the **Logs** section of the Voice panel. Navigate to the Voice Logs section to view and access the recording associated with the respective call.

#### 2. Access Recordings Through the Webhook Node in the IVR Flow:

You can retrieve the recording through a webhook by following these steps:

1. Add a **Webhook Node** after the Record Node in your IVR flow.

2. Configure the webhook with your required endpoint.

3. Include the `#record` variable in the webhook request body.

The `#record` variable provides access to the recorded message, allowing you to process the recording at your end.

#### 3. Access Recordings Through Inbound/Outbound Webhooks

You can also receive the recording URL through the **Inbound/Outbound Webhook** configured in the Voice panel. The recording URL can be used to access the recorded audio file.

**Note:** The recording URL remains valid for **7 days** from the time it is generated. Please ensure that you access or store the recording within this validity period.
