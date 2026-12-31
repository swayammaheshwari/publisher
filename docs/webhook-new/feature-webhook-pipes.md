---
source: "msg91-help"
title: "Feature: Webhook Pipes"
description: "Transform and format variables directly in webhook payloads with Webhook Pipes. Use pipe syntax to trim, uppercase/lowercase, format dates and numbers, and apply defaults."
---

**Webhook Pipes** allow you to transform and format variables directly inside `body` before they are sent in the webhook payload.

This feature enables you to perform operations like:

*   Formatting text

*   Formatting numbers

*   Formatting dates

*   Providing default values

All transformations are defined directly in the template, making webhook payload configuration **more flexible and easier to manage**.

* * *

## **How Pipes Work**

You can apply transformations to variables using the **pipe (**`|`**) syntax**.

#### **Syntax**

Copy

```
{{ variable | pipeName }}
```

If a pipe requires an argument:

Copy

```
{{ variable | pipeName:argument }}
```

* * *

## **Available Pipes**

### **trim**

Removes whitespace from the beginning and end of a string.

Example

Copy

```
{{ name | trim }}
```

* * *

### **uppercase**

Converts text to uppercase.

Example

Copy

```
{{ name | uppercase }}
```

* * *

### **lowercase**

Converts text to lowercase.

Example

Copy

```
{{ name | lowercase }}
```

* * *

### **sentencecase**

Capitalizes the first letter and converts the rest of the text to lowercase.

Example

Copy

```
{{ name | sentencecase }}
```

* * *

### **numeral**

Formats numbers for better readability.

Example

Copy

```
{{ amount | numeral:0,0.00 }}
```

Output example

Copy

```
1,234.00
```

* * *

### **datetime**

Formats date values.

Example

Copy

```
{{ createdAt | datetime:YYYY-MM-DD }}
```

Example output

Copy

```
2026-03-09
```

#### **Supported DateTime Formats**

**Format**

**Example Output**

**Description**

`YYYY-MM-DD HH:mm`

2025-06-23 14:30

General readable date & time

`YYYY-MM-DD HH:mm:ss`

2025-06-23 14:30:45

Date & time with seconds

`YYYY/MM/DD HH:mm:ss`

2025/06/23 14:30:00

Legacy readable format

`DD-MM-YYYY`

23-06-2025

Date-only format

`MM/DD/YYYY hh:mm A`

06/23/2025 02:00 PM

US format with AM/PM

`ddd, MMM D, YYYY h:mm A`

Mon, Jun 23, 2025 2:00 PM

Human-friendly display

`YYYY-MM-DDTHH:mm:ssZ`

2025-06-23T14:30:00+05:30

ISO 8601 with timezone

`X`

1647441774

Unix timestamp (seconds)

`x`

1647441774000

Unix timestamp (milliseconds)

* * *

#### **Notes**

*   Format tokens follow standard date formatting conventions (e.g., `YYYY`, `MM`, `DD`, `HH`, `mm`, `ss`).

*   Use `A` for AM/PM and `ddd` / `MMM` for day/month names.

* * *

### **default**

Provides a fallback value if the variable is empty, `null`, or `undefined`.

Example

Copy

```
{{ name | default:Guest }}
```

If `name` is missing, the result will be:

Copy

```
Guest
```

* * *

## **Example Webhook Template**

Example `resPayloadFormat`:

CollapseCopy

```
{...}
```

Example output payload:

CollapseCopy

```
{...}
```

* * *

## **Important Notes**

*   Pipes execute **from left to right**.

*   Arguments are passed using `:` after the pipe name.

*   All expressions must be wrapped inside `{{ }}`.

*   If a pipe is not recognized, the value will remain unchanged.
