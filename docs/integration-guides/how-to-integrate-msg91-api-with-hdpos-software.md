---
source: "msg91-help"
title: "HDPOS software- How to integrate MSG91 API"
description: "Integrate MSG91 API with HDPOS software. Send SMS, manage notifications, and streamline retail communication workflows reliably for improved efficiency."
---

To integrate with HDPOS smart software, please follow the procedure:

1\. log in to your HDPOS software using your Admin credentials.  

2\. After login, go to the option of Settings and then click on SMS settings.   

![](https://phone91.com/static/msg91/16591917674441659191773246182.png)

3\. You will get the SMS gateway settings for the API configuration. Use the below API by passing the value of the parameter of the authentication key, sender, and route, and then save the changes.  

API: [https://control.msg91.com/api/sendhttp.php?sender=MSGIND&route=4&mobiles=\[TONUMBER\]&authkey=yourauthey&message](https://control.msg91.com/api/sendhttp.php?sender=MSGIND&route=4&message=Hello!)**\=\[MSGTEXT\]**  

![](https://phone91.com/static/msg91/16591917680211659191773427101.png)
