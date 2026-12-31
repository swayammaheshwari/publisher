---
source: "msg91-help"
title: "How to send the CRQID via Email"
description: "Learn how to pass the CRQID customer parameter in MSG91's email API requests. This guide includes a curl example with recipients, from, domain, reply_to, attachments, and template_id, and notes that CRQID is case-sensitive."
---

**To send the CRQID( Customer parameter) in the email, you just need to pass the additional parameter of “CRQID” in the API**

curl --location '[https://control.msg91.com/api/v5/email/send](https://control.msg91.com/api/v5/email/send)' \\

\--header 'accept: application/json' \\

\--header 'authkey: YOUR\_MSG91\_AUTH\_KEY' \\

\--header 'content-type: application/JSON' \\

\--data-raw '{

"recipients": \[

{

"to": \[

{

"name": "Recipient1 name",

"email": "Recipient1 email",

"CRQID": "your-crqid"

}

\],

"variables": {

"name": "Name 1"

}

},

{

"variables": {

"name": "Name 2"

}

}

\],

"from": {

"name": "Joe",

"email": "sender@email.address"

},

"domain": "The domain which you have registered with us. We sign DKIM with this domain.",

"reply\_to": \[

{

"email": "[reply1@email.com](mailto:reply1@email.com)"

},

{

"email": "[reply2@email.com](mailto:reply2@email.com)"

}

\],

"attachments": \[

{

"filePath": "Public path for file.",

"fileName": "File Name"

},

{

"file": "File in Data URI format data: content/type;base64,<data>.",

"fileName": "File Name"

}

\],

"template\_id": "YOUR\_UNIQUE\_TEMPLATE\_NAME"

}'

Note: The CRQID parameter is case-sensitive.
