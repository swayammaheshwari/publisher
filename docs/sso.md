---
source: "msg91-help"
title: "Single Sign-On (SSO) Integration Guide"
description: "Learn how to implement Single Sign-On (SSO) using a domain public key to encrypt user data, generate a secure token, and redirect users for automatic login. PHP example included."
---

This guide explains how to set up Single Sign-On (SSO) integration using a public key and encrypted user data.

Using SSO allows users to log in securely without entering their password manually.  

## How SSO Works

The SSO process includes the following:

1.  Generate a public key for your domain

2.  Encrypt user details using the public key

3.  Generate the SSO URL using the encrypted token

4.  Redirect the user to the generated URL for automatic login

## Step 1: Generate a Public Key

Before using SSO, you need to generate a public key for your domain.

The public key is unique for each domain and is used to securely encrypt user data.

#### To generate a key:

1.  Navigate to the SSO settings section in the panel

2.  Click **Generate Key**

3.  Enter your domain details

4.  Save the configuration.  

![Screenshot 2026-05-21 at 6.41.51 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KUMyUrk-CEe_/2g9annHf6xhu/3781122d-71d8-4eea-aa90-df1f96900a05_Screenshot 2026-05-21 at 6.41.51 PM.webp>)![Screenshot 2026-05-21 at 6.43.52 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KUMyUrk-CEe_/2g9annHf6xhu/5fd529a8-1d1d-47f0-ad67-72e701e9f7aa_Screenshot 2026-05-21 at 6.43.52 PM.webp>)

## Additional Key Management Options

After generating a public key, you can also manage existing keys whenever required.

#### Edit a Public Key

You can update the following details of an existing key:

*   Domain

*   Status:

    *   Active

    *   Inactive

> Note: Only active keys can be used for SSO encryption.

**Delete the Generated Key (UI)**

Keys can be deleted if no longer required. Once deleted, encryption using that key will no longer work.

![Screenshot 2026-05-21 at 6.45.05 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KUMyUrk-CEe_/2g9annHf6xhu/455e353c-d391-4d3a-ad52-2ad5d0c71e96_Screenshot 2026-05-21 at 6.45.05 PM.webp>)![Screenshot 2026-05-21 at 6.45.21 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KUMyUrk-CEe_/2g9annHf6xhu/738675e7-00e9-46a8-9c27-d907774f8226_Screenshot 2026-05-21 at 6.45.21 PM.webp>)

## Option A: Encrypt Data Using Custom Code (PHP)

You can generate the encrypted SSO token directly from your server using your public key.

A sample PHP script can be used to:

*   Encrypt the data using the public key

*   Generate a secure token

You may also implement the same logic in other programming languages based on your application requirements.

<?php  
$publicKey = "-----BEGIN PUBLIC KEY-----  
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAzpw15zd52NU5xFP1rS9r  
AQDpjgpW5wMXXXXXXXXXXXXXXNdfXKz2J2/zxRv25igdDwALDemjjbnXP2IbS+Wefa3EH0D1xE  
JQIDAQAB  
\-----END PUBLIC KEY-----";  

$payload = \[  
    "name" => "QA subaccount",  
    "email" => "example@xyz.com",  
    "mobile" => "9198XXXXXXXX"  
\];  

$publicKeyResource = openssl\_pkey\_get\_public($publicKey);  
if (!$publicKeyResource) {  
    throw new Exception("Invalid public key");  
}  

$data = json\_encode($payload);  
$encrypted = '';  
$result = openssl\_public\_encrypt($data, $encrypted, $publicKeyResource);  

if (!$result) {  
    throw new Exception("Encryption failed: " . openssl\_error\_string());  
}  

echo rtrim(strtr(base64\_encode($encrypted), '+/', '-\_'), '=');  
?>

**Test Online:** You can run this script at [https://www.programiz.com/php/online-compiler/](https://www.programiz.com/php/online-compiler/)

## Step 2: Generate the Final SSO URL

After encryption, you will receive a Base64 URL-safe encoded token.

Use this token in the following URL format:

Copy

```
<BASEURL>/sso?token=<encrypted_data>
```

#### Example

Copy

```
https://control.msg91.com/sso?token=xxxxxxxxxx
```

Replace:  

*   `<encrypted_data>` with the generated encrypted token  

Once the URL is created, redirect the user to it for automatic login.

## Important Notes

*   Ensure your server date and time are accurate to avoid token validation issues

*   Always use the latest active public key for encryption

*   Tokens are time-sensitive, so users should be redirected immediately after token generation

*   Tokens generated using deleted or inactive keys will not work
