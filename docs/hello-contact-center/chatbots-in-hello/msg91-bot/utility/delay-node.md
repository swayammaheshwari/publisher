---
source: "msg91-help"
title: "Delay Node"
description: "Implement delay nodes in MSG91 bots effectively and reliably. Schedule messages, control timing, and optimize conversation flows dynamically for all campaigns."
---

The delay node is used to add delay of certain minutes or seconds in between the flow. Simply drag the card to the canvas. Select the number of minutes or seconds of delay you wish to add and click on save.

Further two nodes will be created as next and interrupted. The next node is used to add the flow post the delay completion. The interrupt node is used to add the message one needs to send if a user interrupts in before delay is finished.

For example, if I wish to add a delay of about 3 seconds post someone processes the payment, The next node will convey the payment status. If user interrupts before I receive the status, I can convey the user to kindly wait, payment is still processing.

![Screenshot 2025-04-05 5.39.49 PM.png-cpf13u](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/omaZMYXJ43tU/4tiPlORM6CLs/9093a123-e13d-48c6-b64b-9cf23ae3a8c7_Screenshot 2025-04-05 5.39.49 PM.png>)
