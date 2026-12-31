---
source: "msg91-help"
title: "S3 bucket"
---

**Here is the process to add custom files upload through S3 bucket.**

S3 offers scalable, secure object storage for diverse use cases like data lakes, websites, apps, backups, and analytics. Its management features help optimize, organize, and control data access to meet business and compliance requirements.

*   Go to the Hello panel and click on All inboxes in the Manage section. And click on the All inboxes.  

![Kb172069924401703517](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/nnZnGt51SmS_/1770118774472_Kb17206992440170351720699241339.webp)

*   Select the inbox where to add custom files 

![Kb172069953677763417](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/nnZnGt51SmS_/1770118774323_Kb17206995367776341720699530883.webp)

*   Click on Custom File Upload 

![Kb172069961058991917](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/nnZnGt51SmS_/1770118774354_Kb17206996105899191720699609270.webp)

*   Click on Upload Type and Select S3 instead of Hello.  

    ![Kb172076332528053117](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/nnZnGt51SmS_/1770118774313_Kb17207633252805311720763323845.webp)
*    After that enter All the Access key of S3 bucket   

    ![Kb172076343832587717](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/nnZnGt51SmS_/1770118774368_Kb17207634383258771720763436646.webp)
*   Add The keys and TEST the connection  

    **NOTE**: For testing purposes a custom test bucket is created at hello. You can access the credentials from here   
    S3\_bucket\_name: hellocustomtest  
    S3\_access\_key: YOUR_ACCESS_KEY  
    S3\_secret\_key: YOUR_SECRET_KEY  
    S3\_region: ap-south-1  

    ![Kb172076361449264617](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/nnZnGt51SmS_/1770118774381_Kb17207636144926461720763612802.webp)
*   Click upon Test Connection .  

    ![Kb172076367594251517](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/nnZnGt51SmS_/1770118774694_Kb17207636759425151720763673980.webp)

*   After that Click Upon Save and Mark it as Active .

**Notes** -

       **1**.Users can select S3 as a custom file store.

2.  Setting is available for all the inboxes (currently twitter and numbers do not support the attachments but the setting is still available for the same).

3.  All inbound and outbound messages are stored in hello S3 by default.

4.  When a user selects storage to the client's S3, all inbound and outbound files are stored in the user's s3 for that particular inbox.

5.  setting can only be applied to a particular inbox, for the same setting to new inbox, users need to create a new setting in another inbox.

6.  by default attachments are stored in hello S3.

7.  for successful completion of test/connection, S3 should be open for put,delete,and get operations.

8.  as we are not storing any attachment data, any lost attachments and in-bounds cannot be recovered from the hello end. (in case of client S3 connection failure or accidental deletes)

9.  As some attachments are still stored on respective micro-services (whatsapp, mailer) those attachments are not deleted from the hello end.
