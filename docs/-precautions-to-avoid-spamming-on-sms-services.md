---
source: "msg91-help"
title: "Precautions to Avoid Spamming on SMS Services"
description: "Follow MSG91 precautions to avoid spamming on SMS services. Stay compliant, protect deliverability, and maintain customer trust always."
---

1.  **IP security** : If IP security is enabled and you have whitelisted your IP address, only the requests received from that whitelisted IP will be processed; all others will be rejected. In scenarios if Authkey is compromised and someone attempts to send messages, those requests will also be rejected. This acts as a protective measure to safeguard your account.  
    Help article: [/docs/api/what-do-you-mean-by-api-security](/docs/api/what-do-you-mean-by-api-security)  

2.  **County block :**To prevent untargeted and undesired SMS traffic to countries with higher pricing, you can take measures that also aid in addressing bot attacks and spamming.  
    Help article: [/docs/best-practices/how-to-block-countries-above-a-set-sms-price](/docs/best-practices/how-to-block-countries-above-a-set-sms-price)  

3.  **Keep it secret :** Never hard-code keys or credentials directly into your source code, public repositories, logs, or client-side code (like JavaScript running in browsers). Keys must remain confidential to avoid unauthorized access.

4.  **Use environment variables :** Store keys securely in environment variables or secret management services (e.g., AWS Secrets Manager, HashiCorp Vault, Azure Key Vault). This prevents them from being exposed in codebases, config files, or version control.

5.  **Rotate keys regularly** : Implement a process to periodically change (rotate) keys. This reduces the risk of long-term misuse if a key is compromised. Automated rotation policies are recommended where possible.

6.  **Apply least privilege** : Always generate scoped keys with only the minimal level of access required for their purpose. Avoid using overly privileged keys for simple tasks. This limits the potential impact of misuse.

7.  **Monitor and Audit** : Enable detailed logging of all key activity. Regularly review access logs to detect abnormal usage patterns, such as unexpected locations, spikes in requests, or unauthorized services attempting access. Set up alerts for suspicious activity.

8.  **Encrypt in transit and at rest** : Always transmit keys over secure channels (TLS/HTTPS). Store them in encrypted formats on disk, databases, or secret managers. This ensures they remain protected even if storage systems are compromised.

9.  **Avoid insecure sharing** : Do not share keys via email, chat apps, or plain-text documents. Use secure channels such as password managers, encrypted vaults, or secure API gateways for controlled distribution.

10.  **Revoke unused or compromised keys immediately** : If a key is no longer in use, disable or delete it right away to minimize risk. In case of compromise, revoke the key immediately and issue a replacement.
