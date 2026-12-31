---
source: "msg91-help"
title: "How to send + sign in SMS from API?"
description: "Send the “+” sign in SMS from MSG91 API correctly today. Ensure accurate message formatting and delivery for international numbers reliably."
---

If you are using API and need to send a "+" sign in the content, you need to **Double-encode** the + sign in the message content.

**Here is a sample code for PHP:**

<?PHP

$message = "YOUR+++MESSAGE+++++WITH++++ PLUS++++SIGN";  
$message = urlencode($message);  
$message = urlencode($message);  

//now the message is **double**\-**encoded**

//send this message  

?>

You can use this for encoding - [https://meyerweb.com/eric/tools/dencoder/](https://meyerweb.com/eric/tools/dencoder/)

**Note**: If you are unable to get the + sign with double encoding, try **Triple** encoding and then send the message.
