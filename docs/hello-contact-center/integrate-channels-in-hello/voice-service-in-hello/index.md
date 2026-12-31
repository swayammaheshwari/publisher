---
title: "Voice Service in Hello"
description: "Enable voice service in Hello with MSG91 effectively. Make and receive calls, automate workflows, and improve customer support reliably."
---

In accordance with government regulations, it is mandatory to use a VPN when making or receiving calls through Hello with an Indian number as the caller ID.

Kindly adhere to the instructions provided below to set up the VPN:

**1.** If an Indian phone number is chosen as the caller ID, the Call Icon will be enabled in the Hello Compose Popup. 

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/c3To_T-LloGc/1770119302332_Kb1683405828159471Screenshot_2023-05-07_at_20212_AM.webp)

**Hello Interface with Calling Icon enabled**

**2.** To access the VPN credentials section, please click on the Calling icon. To download the Wireguard VPN, which we are currently utilizing, kindly click on the link provided [here](https://www.wireguard.com/install/), or alternatively, click on the "**Download Wireguard**" link above the Configuration Window.\

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/c3To_T-LloGc/1770119302337_Kb1683406236700867Pop.webp)

**Popup with Wireguard VPN Credentials**

**3.** Once Wireguard has been installed, create an empty tunnel and copy and paste the configuration information from the screenshot above into the text area. Be sure to overwrite any existing text in the area.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/c3To_T-LloGc/1770119302335_Kb1683406882751317WGuard.webp)

**Create an Empty Tunnel on WireGuard**

**4.** Save and enable the tunnel.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/c3To_T-LloGc/1770119302344_Kb1683406983275131WGuard2.webp)

**Add the Tunnel and Save it**

**5.** On Hello, click the "Reconnect SIP" button located next to the softphone or reload the page. Afterward, attempt to make an outbound call. Outbound calling will be successful, inbound calling should also function as intended.\
\
\
The Voice architecture has been updated, and as part of these changes, the VPN credentials have also been changed. You will need to create a new VPN tunnel using the updated credentials.

**Please note:** To receive incoming calls on the web, you need to select **Hello** under Voice Services, as shown below.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/c3To_T-LloGc/5a8b5a43-4461-4d5f-87e8-b15c5ad1d35b_image.webp)

**Enable Voice by clicking on Reconnect**
