---
source: "msg91-help"
title: "Voice Redesign Template Change"
description: "Apply voice redesign template changes in MSG91. Update call flows, customize templates, and enhance campaign efficiency effectively for all users."
---

**Voice Redesign Template Changes:**

**1\. Custom Content Inclusion:**

\- Users can now add custom text, variables, and existing files directly into

the template.

\- Text content (if any) is internally transformed into a file format.

\- If the text content comprises at least 8 unique characters, the first 8

unique characters are used as the text\_file\_name but if the text content

contains fewer than 8 unique characters, an additional 8-character slag is

appended.

\- In the UI,files highlighted in green indicate an active file, while file with

red indicates the file is inactive. Additionally, to use files in campaign or

template calls, file approval needs to be done.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/85fa1d07-5b3c-4051-8ed6-578a80e0a3ea_image.webp)![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/6186d787-b868-4e3a-98de-bd1ae6d146ef_image.webp)

**2\. Custom Voice Selection:**

\- User have the ability to specify a custom voice\_name for each

template.

\- The playback of variables and text within the template will be according

to chosen voice\_name.

**3\. Support to play Active and Inactive File in template playback :**

\- User can add both active and inactive files to the template, but when you

make a template call if any inactive file exists in the template then that file

will be skipped to play in a call.

\- During template playback, users have the option to select from multiple

versions of a file. However, during a campaign or template call, the active

version of the file will be played.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/d29fd0b9-f7a3-4809-a97f-8df57a34827d_image.webp)

**Feature: Show/Play Used Variables in Template**  

The **“Show/Play Used Variables in Template”** feature allows users to **view or play the variables** used within a voice template whenever it is triggered — either through a **campaign** or a **single API call**.

This helps users verify which variables were applied in real time and ensures transparency in template execution.

* * *

### **How It Works**

#### **1\. Template Execution in Campaigns & APIs**

*   When a template is executed via a campaign or API, users can **play the recording** from the logs to check which variable values were used in that call.

#### **2\. IVR (Interactive Voice Response) Usage**

*   In the **Number Input Node**, the captured variable values are displayed in the IVR input field (in text format).

*   In the **Playback Node**, the same variable values are also displayed in text format within the IVR input field.The **“Show/Play Used Variables in Template”** feature allows users to **view or play the variables** used within a voice template whenever it is triggered — either through a **campaign** or a **single API call**.

    This helps users verify which variables were applied in real time and ensures transparency in template execution.

    * * *

    ### **How It Works**

    #### **1\. Template Execution in Campaigns & APIs**

    *   When a template is executed via a campaign or API, users can **play the recording** from the logs to check which variable values were used in that call.

    #### **2\. IVR (Interactive Voice Response) Usage**

    *   In the **Number Input Node**, the captured variable values are displayed in the IVR input field (in text format).

    *   In the **Playback Node**, the same variable values are also displayed in text format within the IVR input field.

#### **1\. Playback Node**

If the node plays a template **with variables**, the log will show:  
Playback node executed (played a template with variables: VAR1:HELLO, VAR2=123456) ->  

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/66fUkBxabty6/f1efeb94-9b15-489b-9ba3-60f3752ceb01_image_compressed.png)

If no variables are used in the template:  
Playback node executed (played a message) ->

#### **2\. Number Input Node**

If the node plays a **template with variables** and the user enters input:  
Number Input node executed (played a template with variables: VAR1:HELLO, VAR2:500), user entered: 1 ->

*   If templates are used:  
    Number Input node executed, user entered: 1 ->

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/66fUkBxabty6/c15b3886-e1f0-4e4b-88bd-0c1f736c3c72_image_compressed.png)
