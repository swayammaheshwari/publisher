---
source: "msg91-help"
title: "RCS Template creation and Best Practices"
description: "Apply RCS template creation best practices in MSG91 effectively. Optimize structure, content, and branding for higher engagement rates."
---

**NOTE** : Please note that promotional messaging is permitted only between 9 AM and 9 PM, as per the standard policy. Kindly schedule your promotional campaigns within this time frame.  

RCS will be delivered to:

1.  Both Android and IOS users.

2.  RCS on iOS is currently supported only on Jio network.

3.  Internet Connection of the user must be on.

4.  Phone must have Google messaging to receive RCS.

5.  Each user can receive up to 4 RCS templates per month, ensuring controlled and effective communication.

**Basic Message**

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/LkWWYZusxhwn/c1be5348-fa9e-4138-a9c0-e32b55bbce54_pasted-image-0.webp)

The Basic Message within Rich Communication Services (RCS) operates functionally identical to a Short Message Service (SMS) text message. It transmits content solely in plain text format, prioritizing reliable delivery for straightforward communication.  

**Single Rich Cards**

It is a regular text message with a single, interactive element to grab attention. Add a picture/video/gif , product link, or clickable button to make your message stand out. Rich cards can contain the following items:

*   Image/video

*   Title text

*   Description text

A list of suggested replies and suggested actions (maximum 4) A rich card can contain any or all of the listed items, but a card must contain at least an image, video, or title to be valid.  

Sizes are generally dependent on the screen size and not one size fit all be possible. However, please try a **2:1 or 7:3 or 16:9 ratio for Single Rich card** and it should work with most android phones.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/LkWWYZusxhwn/1c4bb5fc-b688-4e4a-93eb-bdd5faad023b_pasted-image-0.webp)

**Best Practices for Rich Card with images**

*   Maximum 2MB for standalone image

*   Optimum resolution for media (Rich card Image ) is 1440px x 720px

*   The number of characters in the Card Description should not exceed 2000 characters. (We recommend 112 characters or below)

*   The number of characters in the Card Title should not exceed 80 characters. (We recommend 40 characters or below)

*   Maximum four Suggested Actions (CTAs) allowed. (We recommend 2CTAs per rich card)

*   Currently, only attachment URLs with a valid file extension **(for example, .jpg, .png, etc.)** are supported while creating RCS templates.  
    Example: [https://files.msg91.com/396301/mcctcmkw.jpeg](https://files.msg91.com/396301/mcbtcmkw.jpeg)

**Supported Formats**

*   For Images: jpeg, jpg, gif, png

*   For videos: mp4, mpeg, mpeg4, webm.  
    ****

**Best practices for Rich Card for Videos**  

*   Maximum 10MB for standalone video

*   Maximum 40Kb for thumbnails

*   Optimum resolution for media (Video) is 1440px x720px. (Recommended but not mandatory)

*   Optimum resolution for the media's thumbnail is 770x335 px. (Recommended but not mandatory)

*   Number of characters in Card Description should not exceed 2000 characters. (We recommend 112 characters or below)

*   Number of characters in Card Title should not exceed 80 characters. (We recommend 40 characters or below)

*   Maximum four Suggested Actions (CTAs) allowed. (We recommend 2 CTAs per rich card)

**Supported Formats**

*   For videos: mp4, mpeg, mpeg4, webm

**Carousel Teamplate**   
The RCS carousel is a horizontally scrollable set of 2 to 10 vertical rich cards. Each card can include the following elements.  

**Title text** - Maximum 200 characters  
**Subtitle text** - Maximum 2000 characters  
**Media** - **It should have an aspect ratio of 3:2.5.** When the media has a **3:2.5 aspect ratio**, the optimal resolution for the media is 960x720 px with a maximum file size of 1 MB for images and 5 MB for video  
**Ensure that all critical information, such as text, logos, or key visuals, is positioned at the center of the image.**  
Media Thumbnail: The optimal resolution for the media's thumbnail is 605x452 px with a recommended file size of 40 kB and a recommended maximum size of 100 kB  
Suggested actions have a maximum of 25 characters  
Up to 4 buttons (RCS limitations) In each rich card  

![Kb173383398019785217](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LkWWYZusxhwn/1770118658646_Kb17338339801978521733833977078.webp)
