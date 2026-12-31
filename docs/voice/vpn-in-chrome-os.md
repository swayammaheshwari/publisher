---
source: "msg91-help"
title: "VPN in Chrome OS"
description: "Configure VPN in Chrome OS for MSG91. Secure your connections, maintain privacy, and ensure safe access to messaging and voice services efficiently."
---

**Steps for setting up Wireguard in Chrome OS**

 Via Cross Terminal

Sample wireguard configuration:

\[Interface\]  
PrivateKey = YOUR_VPN_KEY  
Address = 10.8.224.215/32  

\[Peer\]  
PublicKey = YOUR_VPN_KEY  
AllowedIPs = 10.8.0.1/32, 10.1.1.0/24, 192.168.2.0/24, 10.75.254.16/30, 172.27.224.0/20  
Endpoint = 203.0.113.10:51820  
PersistentKeepalive = 5

*   Open "Crosh terminal" using **ctrl + alt + t** 

*   Create new wireguard profile using command : 

**wireguard new <vpn\_name>**  
    EXAMPLE : wireguard new testvpn

*   Set local ip address using command:  
        **wireguard set <vpn\_name> local-ip <Address>**  

        (**NOTE** : here local-ip  will be **“Address”** parameter (excluding /32 value) shown above in the **“sample wireguard configuration” )**  

        EXAMPLE : wireguard set testvpn local-ip 10.8.224.215

*   set private key using command:

    *   **wireguard set <vpn\_name> private-key**

    *   after running this command you will be prompted to enter private key

    *   then enter **private-key** value  

*   set the peer information using commmand:

    *   **wireguard set <vpn\_name> peer <public\_key\_value>** 

    *   ex:wireguard set testvpn peer 65Ccqs2TzApWQTIz0H6/wym3NJZmX0d4UWwOSid8+lc=

*   set allowed IP’s field using command:

    *   **wireguard set <vpn\_name> peer <public\_key\_value> allowed-ips**     **<allowed\_ip value>**

**NOTE: Please remove spaces between allowed ip values**

****

Check in the setting→Network→VPN→Choose your created VPN and connect it.

Via Using GUI

Go into settings and then Click on network and click on add connection.  

![](https://phone91.com/static/msg91/Kb1701935458790617Screenshot_2023-12-05_62658_PM.png)

Select  Add built in VPN..

![](https://phone91.com/static/msg91/Kb1701935746087194Screenshot_2023-12-05_63213_PM_1.png)

Select "WIREGUARD" in Provider type by clicking on drop down button   

![](https://phone91.com/static/msg91/Kb170193656937435image_3.png)

Fill all the credentials carefully including Client IP Address, Then select "I have a Key Pair" from key dropdown menu.

Enter Private Key and Public Key and also Endpoint.

Then Add Allowed IP's.

**NOTE: Please remove spaces between allowed ip values**

Now add Persistent keepalive interval "5"

![](https://phone91.com/static/msg91/Kb1701937757990656Screenshot_2023-12-05_63723_PM.png)

            Click on Connect and your VPN is now connected.

             After the VPN is connected Check Sever name by following these steps

             Click on Network,click on VPN network which is connected, now click on name server, see weather it is google name servers or not if not click on Google name servers.
