---
source: "msg91-help"
title: "Static IP Resolution on Various Cloud Providers"
description: "Resolve static IP issues on cloud providers with MSG91 support. Configure networks correctly to ensure stable API access and reliable messaging."
---

Enabling IP Security in your MSG91 account helps you to have a track of API calls from whitelisted IPs only. When there is an API hit, we’ll match the connecting IP against this list to allow or deny access. With this feature, even if your API is discovered or stolen, only your servers will be able to use it.

Isn't this super easy to set it up, we highly recommend you to use this feature.

For Cloud service users, where IPs are dynamically allocated on new instance creation,  we have got you covered. Here is the list of major cloud service providers' authorized solutions for associating a fixed IP to the instance.

**Cloud Service Providers**

**Solution**

Amazon Elastic Beanstalk

[https://aws.amazon.com/premiumsupport/knowledge-center/elastic-beanstalk-static-IP-address/](https://aws.amazon.com/premiumsupport/knowledge-center/elastic-beanstalk-static-IP-address/)

Amazon EC2 \[Elastic Compute Cloud\]

[https://aws.amazon.com/premiumsupport/knowledge-center/ec2-associate-static-public-ip/](https://aws.amazon.com/premiumsupport/knowledge-center/ec2-associate-static-public-ip/)

AWS Instances with Pool of Instances/ Dynamic Instances

[https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html](https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html)

GCP \[Google Cloud Platform\]

[https://cloud.google.com/compute/docs/ip-addresses/reserve-static-external-ip-address#reserve\_new\_static](https://cloud.google.com/compute/docs/ip-addresses/reserve-static-external-ip-address#reserve_new_static)

Azure

[https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-addresses](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-addresses)

Digital Ocean

[https://docs.digitalocean.com/products/networking/floating-ips/](https://docs.digitalocean.com/products/networking/floating-ips/)

Heroku

[https://devcenter.heroku.com/articles/fixie#:~:text=Fixie%20is%20an%20add%2Don,impermanent%20set%20of%20IP%20addresses](https://devcenter.heroku.com/articles/fixie#:~:text=Fixie%20is%20an%20add%2Don,impermanent%20set%20of%20IP%20addresses)
