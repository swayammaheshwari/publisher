---
source: "msg91-help"
title: "How to pass CRQID in WhatsApp?"
description: "Guide on using CRQID with MSG91's WhatsApp Bulk Outbound API. Shows root-level and recipient-level CRQID configurations with curl examples for template messages."
---

1.  **CRQID at Root Level**

curl --location '[https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/](https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/) \\

\--header 'Content-Type: application/json' \\

\--header 'authkey: 27XXXXXXXXXXXXXX' \\

\--data '{

"integrated\_number": "your integrated number",

"content\_type": "template",

**"CRQID": "Main\_Test\_Campaign",**

"payload": {

"messaging\_product": "whatsapp",

"type": "template",

"template": {

"name": "fddsfds",

"language": {

"code": "en",

"policy": "deterministic"

},

"namespace": "338cef55\_a0f8\_4b2e\_97f4\_e030XXXX27",

"to\_and\_components": \[

{

"to": \["919XXXXXXXXX"\],

"components": {}

},

{

"to": \["918XXXXXXXXX"\],

"components": {}

}

\]

}

}

}'

2.  **CRQID at the Recipient Level**

curl --location '[https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/](https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/)' \\

\--header 'Content-Type: application/json' \\

\--header 'authkey: 27XXXXXXXXXXXXXXX' \\

\--data '{

"integrated\_number": "your integrated number",

"content\_type": "template",

"payload": {

"messaging\_product": "whatsapp",

"type": "template",

"template": {

"name": "fddsfds",

"language": {

"code": "en",

"policy": "deterministic"

},

"namespace": "338cef55\_a0f8\_4b2e\_97f4\_e03XXXX4927",

"to\_and\_components": \[

{

"to": \["919XXXXXXXXX"\],

"components": {},

**"CRQID": "User\_001"**

},

{

"to": \["918XXXXXXXXX"\],

"components": {},

**"CRQID": "User\_002"**

}

\]

}

}

}'
