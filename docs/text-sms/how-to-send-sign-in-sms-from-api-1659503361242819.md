---
source: "msg91-help"
title: "How to send + sign in SMS from API?"
description: "Send “+” sign in SMS via MSG91 API correctly. Ensure accurate formatting for international numbers and reliable message delivery now."
---

If you are using API and need to send a "+" sign in the content, you need to triple encode the + sign in the message content.

Here is a sample code for PHP:

```
<?PHP
$message = "YOUR+++MESSAGE+++++WITH++++ PLUS++++SIGN";$message = urlencode($message);$message = urlencode($message);//now the message is double encoded
//send this message?>
```

You can use this for encoding -[https://meyerweb.com/eric/tools/dencoder/](https://meyerweb.com/eric/tools/dencoder/)
