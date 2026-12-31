---
source: "msg91-help"
title: "WebEngage RCS Integration"
description: "Integrate WebEngage RCS with MSG91 seamlessly. Enable rich messaging campaigns and synchronize customer engagement across platforms efficiently."
---

## **WebEngage RCS Integration through MSG91**

WebEngage RCS Integration Using RSP Private Connector  

This help document guides you through integrating WebEngage with RCS using the RSP Private Connector. Follow these steps to set up the integration and configure the Webhook for fetching delivery events.

### **How to Setup the RCS Connector in WebEngage?**

**Login to WebEngage :-** Go to the WebEngage website and log in with your credentials.

**Navigate to Integrations :-** In the WebEngage dashboard, navigate to Data Platforms > Integrations.

![AD\_4nXcD2FzH2Xhtfbdq](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119277905_image_1770119277859.webp)

**Channel Integration Status** :- Click on Configure RCS.

![AD\_4nXeN3dik9ysLMziA](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278289_image_1770119278147.webp)

**Add Private RSP:** Click on Add “Private RSP”

![AD\_4nXfXdkaMaCQ6kges](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278418_image_1770119278172.webp)

**Enter all the details step by step:**  
Fill in the Configuration Details:-

RCS Service Provider :- Private RSP

Configuration Name :- MSG91 RCS

RCS Business Number :- MSG91 RCS Project ID ([How to Get RCS Project Id?](/docs/rcs/how-to-get-rcs-project-id-))

MSG91 RCS API URL : [https://control.msg91.com/api/v5/rcs/send-rcs-message-web-engage/](https://control.msg91.com/api/v5/rcs/send-rcs-message-web-engage/)

Add Custom Headers

Custom Headers ( authkey ) :-  MSG91Authkey ([How to Get Authkey?](/docs/api/where-can-i-find-my-authentication-ke))

Click on Add RSP Button to save the configuration

![AD\_4nXf56kisUCMO3tCQ](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278360_image_1770119278170.webp)

Select Private RSP in RCS Service Provider **\>>** Give a Name to this Connector (i.e. MSG91 RCS) **\>>** RCS Business Number (Enter RCS Project id From MSG91) **\>>** Add MSG91 RCS API URL mentioned above image **\>>** Click on Add Header and Then type “authkey” in First Box and Enter the MSG91 authkey in second box **\>>** Click “Add RSP” Button.

**Configuring the Webhook for Fetching Delivery Events**  

In the WebEngage dashboard, navigate to Data Platforms > Integrations > Configure RCS.  
Click on the three dots next to your configured RCS integration and select View Webhook URL.  
Copy the displayed URL.

![AD\_4nXfGyyPyo5R0ekXq](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278227_image_1770119278137.webp)

Data Platforms **\>>**  Integrations **\>>**  Configure RCS **\>>** Click on Three Dots **\>>** View Webhook URL **\>>** Copy the Displayed URL  

Now get the WebEngage API Key (Auth Token)

![AD\_4nXchX-KXE2z1F6uN](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278225_image_1770119278134.webp)

Data Platform >> Integrations >> Rest API >> Click View >> Copy The API Key (WebEngage DSN Auth Token) and keep it with you.

Share both the copied Delivery Webhook URL you copied and the API (DSN Auth Token) with MSG91 support team at [support@msg91.com](mailto:support@msg91.com) to enable webengage webhook payload setting in your MSG91 account after that your connector is ready to send RCS messages.

## **How to Create RCS Template In WebEngage?**

**Navigate to Integrations :-** In the WebEngage dashboard, navigate to Data Platforms > Integrations > Channel Integration Status > Click on Configure RCS. > RCS Templates “**+**” Button

![AD\_4nXfNlaZTfsuYkT-l](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278293_image_1770119278145.webp)

Data Platforms > Integrations > Channel Integration Status > Click on Configure RCS. > Click on RCS Templates “**+**” Button.  

**Add Template:** Enter the details of RCS Template Approved on MSG91 and click on Add Template Button on the Right Bottom as shown in below images.

![AD\_4nXeViGICTPq6ibCl](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278333_image_1770119278149.webp)

![AD\_4nXf0C53HfJPn4pR-](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278396_image_1770119278172.webp)

![AD\_4nXc28HAFJY-ZwOWi](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278204_image_1770119278128.webp)

## How to run a RCS campaign Via WebEngage?

**Navigate to Channels :-** In the WebEngage dashboard, Navigate to Channels > RCS > Click on RCS “**+**” Button+  
Navigate to Channels > RCS > Click on RCS “**+**” Button > Follow the Step by Step instruction as shown in below images.

Step 1: Click on the “**+**” Button

![AD\_4nXedA2vYtswJOcCL](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278393_image_1770119278287.webp)

Step 2: Give Campaign name and select the Target Segment

![AD\_4nXeb0rq7bAIL0daE](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278223_image_1770119278133.webp)

Step 3 :  Save&Continue

![AD\_4nXfuxyd5fsb1p75k](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278291_image_1770119278144.webp)

Step 4:  Select Template and then click on Save&Continue

![AD\_4nXe-INaMi0CTybiw](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278421_image_1770119278190.webp)

Step 5 : Test The Campaign and Click on “Save&Continue” (If Received the Test Message)

![AD\_4nXeFEW5hz02FlTfx](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278355_image_1770119278168.webp)

Step 6:  Clcik on the “Launch Campaign” Button

![AD\_4nXesz\_3v-mwmfvto](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278270_image_1770119278138.webp)

Step 7 : Go to the channels > RCS > Click on the Campaign Name > Overview > Check the Delivery Logs Report.

![AD\_4nXeNd-4pSdVw63ss](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/MASqol1b-u7v/1770119278352_image_1770119278164.webp)

Go to the channels **\>>** RCS **\>>** Click on the Campaign Name **\>>** Overview **\>>** Check the Delivery Logs Report

**Summary:**

By following these steps, you will successfully integrate WebEngage with RCS using MSG91's RSP Private Connector. This setup allows you to send personalized messages and track delivery events efficiently. Ensure that all configurations are accurately filled in to avoid any issues with the integration.

* * *

#### **Contributors**

This section was created by the Partners Team: [plugin@msg91.com](mailto:plugin@msg91.com)

#### **\* Tahir Khan**
