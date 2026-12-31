---
source: "msg91-help"
title: "How to configure VPN in Hello for making Voice calls?"
description: "Configure VPN in Hello for making voice calls with MSG91 properly. Ensure secure connections, reliable voice quality, and smooth operations efficiently today."
---

In accordance with government regulations, it is mandatory to use a VPN when making or receiving calls through Hello with an Indian number as the caller ID.

Kindly adhere to the instructions provided below to set up the VPN:

**1.** If an Indian phone number is chosen as the caller ID, the Call Icon will be enabled in the Hello Compose Popup. 

![](https://phone91.com/static/msg91/Kb1683405828159471Screenshot_2023-05-07_at_20212_AM.png)

**Hello Interface with Calling Icon enabled**  

**2.** To access the VPN credentials section, please click on the Calling icon. To download the Wireguard VPN, which we are currently utilizing, kindly click on the link provided [here](https://www.wireguard.com/install/), or alternatively, click on the "**Download Wireguard**" link above the Configuration Window.  

![](https://phone91.com/static/msg91/Kb1683406236700867Pop.png)

**Popup with Wireguard VPN Credentials**  

**3.** Once Wireguard has been installed, create an empty tunnel and copy and paste the configuration information from the screenshot above into the text area. Be sure to overwrite any existing text in the area.

![](https://phone91.com/static/msg91/Kb1683406882751317WGuard.png)

**Create an Empty Tunnel on WireGuard**  

**4.** Save and enable the tunnel.

![](https://phone91.com/static/msg91/Kb1683406983275131WGuard2.png)

**Add the Tunnel and Save it**

**5.** On Hello, click the "Reconnect SIP" button located next to the softphone or reload the page. Afterward, attempt to make an outbound call. Outbound calling will be successful, inbound calling should also function as intended.

**Enable Voice by clicking on Reconnect**
