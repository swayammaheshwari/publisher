---
source: "msg91-help"
title: "How to Send Birthday / Anniversary Greetings with the Help of Segmento"
description: "Learn how to create dynamic birthday and anniversary segments in Segmento using current month and current day filters. Step-by-step setup, reuse guidance, and data field tips."
---

You can use **Segmento filters** to create a dynamic audience for sending birthday or anniversary greetings.

By using the **current month** and **current day** conditions on a date field, Segmento can identify contacts whose birthday or anniversary falls on the current date. The same segment can then be reused every day without manually changing the date.

## Use Case

For example, if you want to send birthday greetings to contacts whose birthday is **22 September**, you can create a segment with the following conditions:

*   Birthday month → Current month

*   Birthday day → Current day

This ensures that only contacts whose birthday falls on the current date are included in the segment.

* * *

## How to Create a Birthday Segment

### Step 1: Open Segmento

Log in to your MSG91 account and navigate to:

**MSG91 → Segmento → Select phonebook (in which you wish to create the segment)**

### Step 2: Add the Birthday Filter

Click **Add Filter**.

Select the date field that contains the contact's birthday information, such as **Bday**.

Configure the first condition as:

**Bday → has current → month**

This condition identifies contacts whose birthday falls in the current month.

### Step 3: Add the Current Day Condition

Click **Add Condition** and select the same birthday field again.

Configure the second condition as:

**Bday → has current → day**

Make sure both conditions are connected using **AND**.

Your filter should look like:

**Bday → has current → month**  
**AND**  
**Bday → has current → day**

This ensures that only contacts whose birthday matches **today's month and day** are included in the segment.

![Screenshot 2026-08-24 at 12.26.39â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gDp4uLp7GcdC/C0tYWtqgP0DF/49946be4-5c9f-49ff-8df0-2ce62e57011a_Screenshot 2026-08-24 at 12.26.39â¯PM.webp>)

### Step 4: Apply and Save the Segment

Click **Apply** to apply the configured filter.

Segmento will display the contacts that match the conditions.

If you want to reuse this audience, click **Save as New Segment** and save the segment.

* * *

## How to Create an Anniversary Segment

You can use the same approach to create an audience for anniversary greetings.

If your contact data contains an anniversary date field, select that field instead of the birthday field.

For example:

**Anniversary → has current → month**  
**AND**  
**Anniversary → has current → day**

This will identify contacts whose anniversary falls on the current date.

* * *

## Why Use Both Current Month and Current Day Conditions?

Using only the **current month** condition will include all contacts whose birthday or anniversary falls during the current month.

Using both **current month** and **current day** ensures that only contacts whose birthday or anniversary falls **today** are included.

* * *

## Example

Suppose today's date is **22 September**.

Contact

Birthday

Matches Segment?

Contact A

22 September

Yes

Contact B

25 September

No

Contact C

22 October

No

**Contact A** matches because both the month and day match the current date.

**Contact B** does not match because the day is different.

**Contact C** does not match because the month is different.

* * *

## Use the Segment for Birthday or Anniversary Greetings

Once the segment is created, you can use the resulting audience with the applicable **Segmento messaging or automation workflow** to send birthday or anniversary greetings.

Because the filter uses the **current month** and **current day** conditions, the same segment can continue to be used for future dates without manually updating the date.

![Screenshot 2026-08-24 at 12.26.46â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gDp4uLp7GcdC/C0tYWtqgP0DF/90a9684d-212a-403b-8ea9-ac51928284c4_Screenshot 2026-08-24 at 12.26.46â¯PM.webp>)

## Important

*   Make sure the birthday or anniversary information is stored in the correct contact field.

*   Ensure the selected field contains valid date information.

*   The segment matches contacts based on the date information available in the respective contact field.

*   If the date information is missing or incorrectly stored, the contact may not be included in the segment.
