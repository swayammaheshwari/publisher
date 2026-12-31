---
source: "msg91-help"
title: "CRQID In WhatsApp"
---

**How can I pass CRQID ( Customer parameter) in WhatsAPP Message**

1.  Payload:  
    {

"integrated\_number": "91XXXXXXXX",

"content\_type": "template",

"CRQID": "Test",

"payload": {

"messaging\_product": "whatsapp",

"type": "template",

"template": {

"name": "fddsfds",

"language": {

"code": "en",

"policy": "deterministic"

},

"namespace": "338cef55\_a0f8\_4bXXXXXXX30a0b94927",

"to\_and\_components": \[

{

"to": \[

"9177XXXXXXX02"

\],

"components": {},

},

{

"to": \[

"91XXXXXXXX6"

\],

"components": {},

}

\]

}

}

}  
2\. Payload:

{

"integrated\_number": "91XXXXXXXX7",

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

"namespace": "338cef55\_a0f8XXXXXXX0b94927",

"to\_and\_components": \[

{

"to": \[

"91XXXXXXX2"

\],

"components": {},

"CRQID": "Test1"

},

{

"to": \[

"917XXXXXXX6"

\],

"components": {},

"CRQID": "Test2"

}

\]

}

}

}

Note: The CRQID parameter is case-sensitive. If the parameter is passed in multiple forms including both payload, the system will always give preference to the one mentioned above, not the one defined in the component.
