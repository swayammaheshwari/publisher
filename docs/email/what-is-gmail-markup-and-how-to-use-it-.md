---
source: "msg91-help"
title: "What is Gmail Markup and How to Use It?"
description: "Understand what Gmail Markup is and how to use it with MSG91 effectively. Enhance inbox experiences with actions, highlights, and rich results seamlessly."
---

Gmail Markup enhances your emails by allowing recipients to take quick actions directly from their Gmail inbox. With this feature, users can interact with emails - such as checking into a flight, confirming an event, or tracking an order - without opening the email fully or clicking external links.

### **Example Use Case:**

For an event reservation email, Gmail Markup can display an "Add to Calendar" button to allow users to add the event to their calendar, and a "Directions" button to get directions to the event directly from their inbox.  

![Screenshot 2025-04-28 at 2.13.17 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/usctM_P63aC0/f5443ea4-9390-4c3e-ae6e-c4d97ae80b73_Screenshot 2025-04-28 at 2.13.17 PM.png>)

### [**Testing Gmail Markup**](https://developers.google.com/workspace/gmail/markup/apps-script-tutorial)

If you want to test before whitelisting your email ID, follow these simple steps:

1.  Visit [script.google.com](http://script.google.com)

2.  After visiting, select 'New Project' from the left side.

3.  You will see a file named Code.gs on the left side.

4.  Replace the content of Code.gs with the following code.

    ```
    /**
     * Send an email with schemas in order to test email markup.
     */
    function testSchemas() {
      try {
        const htmlBody = HtmlService.createHtmlOutputFromFile('mail_template').getContent();

        MailApp.sendEmail({
          to: Session.getActiveUser().getEmail(),
          subject: 'Test Email markup - ' + new Date(),
          htmlBody: htmlBody
        });
      } catch (err) {
        console.log(err.message);
      }
    }
    ```

5.  Click on **Save**

6.  Next, click on the left top side **Files (+)** icon, select **HTML**, and name the file **mail\_template** to match the parameter used in the JavaScript above.

7.  Replace the content of HTML with the following code & Click on **Save**

    ```
    <!--
     Copyright 2022 Google LLC

     Licensed under the Apache License, Version 2.0 (the "License");
     you may not use this file except in compliance with the License.
     You may obtain a copy of the License at

          http://www.apache.org/licenses/LICENSE-2.0

     Unless required by applicable law or agreed to in writing, software
     distributed under the License is distributed on an "AS IS" BASIS,
     WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     See the License for the specific language governing permissions and
     limitations under the License.
    -->

    <html>
      <head>
      <script type="application/ld+json">
    {
      "@context": "http://schema.org",
      "@type": "FlightReservation",
      "reservationNumber": "RXJ34P",
      "reservationStatus": "http://schema.org/Confirmed",
      "underName": {
        "@type": "Person",
        "name": "Eva Green"
      },
      "reservationFor": {
        "@type": "Flight",
        "flightNumber": "110",
        "airline": {
          "@type": "Airline",
          "name": "United",
          "iataCode": "UA"
        },
        "departureAirport": {
          "@type": "Airport",
          "name": "San Francisco Airport",
          "iataCode": "SFO"
        },
        "departureTime": "2027-03-04T20:15:00-08:00",
        "arrivalAirport": {
          "@type": "Airport",
          "name": "John F. Kennedy International Airport",
          "iataCode": "JFK"
        },
        "arrivalTime": "2027-03-05T06:30:00-05:00"
      }
    }
    </script>
    ```

    **To test the script:**

    1.  Select the tab for Code.gs

    2.  Make sure the function **testSchemas** is selected in the **Select function** dropdown menu.

    3.  Click **Run** in the Apps Script development environment.**To test the script:**  

        ![Screenshot 2025-04-28 at 3.34.03 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/usctM_P63aC0/d379b04a-13b1-4306-9545-be5f17ab6694_Screenshot 2025-04-28 at 3.34.03 PM.png>)

The first time you run the script, you'll be asked to grant authorization.  
Once you grant the authorization and the script runs successfully, check your inbox for an email sent from yourself — similar to the following screenshot:

![Screenshot 2025-04-28 at 3.37.21 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/usctM_P63aC0/c4fcdd4f-a56c-4d60-9c35-53f8285de981_Screenshot 2025-04-28 at 3.37.21 PM.png>)

If you're planning to use **Gmail interactive cards** or **actions** in your email templates, you must go through Google's **schema whitelisting process**. This guide will walk you through everything in detail,

**How to Apply for Gmail Schema Whitelisting (Step-by-Step Guide)**  

Before starting:

*   You should have access to your **production domain email** (like `notifications@yourbrand.com`)

*   You must have a **ready-to-use HTML email template**  

## **Step 1: Create the HTML Email Template on MSG91**

1.  Log in to your **MSG91 Dashboard**

2.  Go to **Email > Template**

3.  Create a new **HTML email template** using the HTML & Text editor.

4.  Design the email body you want your customer to receive.

## **Step 2: Choose the Interactive Card (Schema Type)**

Google supports a variety of **interactive cards**, such as:  

*   Flight check-ins

*   Order tracking

*   Event confirmations

*   Appointment reminders

*   Parcel deliveries

*   Restaurant or hotel reservations

To see all supported cards and examples: Visit: [Gmail Markup Documentation](https://developers.google.com/workspace/gmail/markup/reference)

Note - **You can pass multiple parameters as per Gmail Markup documentation. However, what appears in the Gmail preview popup is decided by Google.**

**Step 3: Add Schema Markup to Your HTML Email**  

Once you’ve choosed the interactive card:  

1.  Select the card on the [Gmail Markup Documentation](https://developers.google.com/workspace/gmail/markup/reference)

2.  Copy the **JSON-LD schema code** (starts with `<script type="application/ld+json">`)

3.  In your Msg91 HTML Email, paste this code **after the** `<head>` **tag**.  

**Tip:** Make sure to:

*   Replace all `sample values` in the schema with your actual **data or Handlebars variables “{{var}}”**

*   **Do not remove the “provider” section** – it’s mandatory  

### **Step 4: Validate Your Schema Code**  

**Use Google’s Email Markup Tester to confirm everything is correct.**

1.  Go to [Email Markup Tester](https://www.google.com/webmasters/markup-tester/u/0/)

2.  Paste the **entire HTML email code**

3.  Replace variables with real sample data

4.  Click **Validate**

If it shows “No errors detected,” you’re good to go.  

**Step 5: Test Your Email Schema via Google Apps Script**  

You can also test how your schema looks in a real Gmail inbox.  

1.  Visit [https://script.google.com](https://script.google.com)

2.  Click **New Project**

3.  You will see a file named `Code.gs`. Replace its content with the following:

```
/**
 * Send an email with schemas in order to test email markup.
 */
function testSchemas() {
  try {
    const htmlBody = HtmlService.createHtmlOutputFromFile('mail_template').getContent();

    MailApp.sendEmail({
      to: Session.getActiveUser().getEmail(),
      subject: 'Test Email markup - ' + new Date(),
      htmlBody: htmlBody
    });
  } catch (err) {
    console.log(err.message);
  }
}
```

4.  Click **Save**.

5.  Click the `+` icon → Choose **HTML** → Name the file as `mail_template`.

6.  Paste the validated email template in this HTML file.

7.  Click **Save**.

8.  Go back to `Code.gs` → Select function `testSchemas` → Click **Run**.  

![Screenshot 2025-04-28 at 3.34.03 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/usctM_P63aC0/d379b04a-13b1-4306-9545-be5f17ab6694_Screenshot%202025-04-28%20at%203.34.03%20PM.png)

After successful execution, you'll receive the interactive markup email in the Gmail inbox of the account you used to log in to App Script. Please check only that email ID. If everything appears correctly, proceed to Step 6

## **Step 6: Send Schema Email from MSG91 to Google**

Now as your email template is tested and validated, it’s time to send the real email to Google for whitelisting.

1.  **Open your email template in MSG91.**

2.  **Before sending, make sure:**

*   You are using your **actual production email address** (e.g., `notifications@yourdomain.com`).

*   The **schema (JSON-LD code)** is correctly placed **after the** `<head>` **tag** in the HTML template.

*   All **dynamic variables are properly mapped** in the HTML code.

*   The email you send should be the **final version that your customers will receive**.

3.  **Submit the email template for approval within MSG91.**  
    This approval usually takes around **30 minutes**.

4.  Once approved, go to **Send Email**:

*   Set the recipient email to: `schema.whitelisting+sample@gmail.com`

*   Select your validated template.

*   Fill in all variable values with actual data

*   Ensure the **“From” email domain** (e.g., `@yourcompany.com`) matches your business domain or subdomain.  
    ❗ **Do not use an email from a generic domain** like Gmail or Yahoo.

*   Choose the **email address you want to whitelist in the “From” section,** making sure it includes your **business domain—for example,** [**notifications@yourdomain.com**](mailto:notifications@yourdomain.com)**.**

*   **Send the email directly from MSG91.**

### Important Notes:

*   **Do not use a testing domain or sandbox email address.**

*   **Do not forward this email** — it must be sent freshly and directly from MSG91.

## **Step 7: Submit Google Whitelisting Form (Final Step)**

Visit the Gmail Schema Whitelisting Form - [Gmail Whitelist Request Form](https://docs.google.com/forms/d/e/1FAIpQLSfT5F1VJXtBjGw2mLxY2aX557ctPTsCrJpURiKJjYeVrugHBQ/viewform?pli=1)

You’ll be asked for the following:  

**Important Guidelines**  

*   **No Promotional Content**: Google does not approve schemas for promotional or marketing emails

*   **Use Production Email & Domain**

*   **Wait Time**: Approval takes between **7 days to 3 weeks**

After submitting, Google will manually review and respond to your request. Once approved, your email ID is whitelisted to send interactive schema-based emails via MSG91.

**If you have whitelisted your main domain, then you need to use that main domain to send the markup mail.**
