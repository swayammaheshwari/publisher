---
title: "Lex Bot"
description: "Set up Lex bot in MSG91 effectively. Create automated flows, handle queries, and deliver intelligent interactions efficiently today."
---

Here is the process to create New lex chat Bot-

*   Go to the Hello panel and click on Bots (Chat Bots) in the Manage section. And click on the Create Bot.

![Kb172000935347218317](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259727_Kb17200093534721831720009351077.webp)

*   Select the Lex Bot, fill in all the details, and click save.

![Kb172000935217653172](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259744_Kb1720009352176531720009351044.webp)

*   Then the option to create intent will open, which means the purpose of creating the bot.

![Kb172000938707850817](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259746_Kb17200093870785081720009385892.webp)

*   Add the descriptions and click on save, It will open the option to add details for the bot. The first option is to add Client Query means what will be your user's first query or words.

**Note: These are required values.**

![Kb172000938854024917](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259794_Kb17200093885402491720009386032.webp)

*   Here is an example of the most common queries of our business, you can add it as per your business. Add as many queries as possible, you should cover all the similar as well as different questions and queries. **Note: The client queries should not be the same for multiple intents, for example: If you are providing {Hello and Hi} client queries for the first intent, then you cannot add on these client queries {Hello and Hi} other than the first one.**

![Kb172000957404722617](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259793_Kb17200095740472261720009572243.webp)

*   After this, the next option will be Initial Response- In this, the answer to the user's first query (say what will the bot respond after the user sends hi in the chat).  
    **Note: Initial response is optional.**

You have Seven list options for your user's initial query.

1.  Text - Only text will be sent.

2.  Buttons- we provide options to create three buttons so that the user can choose from them. **Note: You can add a maximum of 3 buttons.**

3.  List- Here you can add a list of products, services, or various other options for users to choose from. The limit of items is 10, you can add at most **10 options.**

4.  Product - Here you can add your Catalog id and product id of a single product.

5.  Product list - Here you can add your Catalog id and multiple products of different products.

1.  Media - In media you can add photos, videos and documents to your chatbot.

choose from. The limit of items is 10, you can add at most **10 options.**

2.  CTA - This means Call To Action. We provide users with call-to-action buttons, in which when the user clicks on this button, he will be redirected to the URL you will insert in the column of the URL.

![Kb172000960934575172](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259731_Kb1720009609345751720009607968.webp)

*   Here is the preview of the text option. Note: The character limit in text is 1024.

![Kb172000961065854717](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259888_Kb17200096106585471720009608122.webp)

*   This is how you can add button options. You can see the preview on the right-hand side.

Note: The character limit on the button is 20 characters.

*   Here is how you can add List Button.

![Kb172000967862899317](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259923_Kb17200096786289931720009677386.webp)

*   Here is how you can add product list, where you can your product and catalogue id.

![Kb172000968202332917](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259938_Kb17200096820233291720009677464.webp)

*   Here is how you can add media. Note: [Check the size and type of media supported.](/docs/whatsapp/whatsapp-media-type-support)

![Kb172007057361179117](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259873_Kb17200705736117911720070572174.webp)

*   After the Initial response, the next option is to add information on User Input:- This means the bot will ask these questions from your users after they respond to the initial response.

*   **Note: Slot names should not be the same for multiple slots, it is a required category.**  

    Like if you want to know the size of the product, and the type of the product from the users.

You can add as many questions here as you want to ask from the users.

Here you have to provide the following:

*   Name of the input (like size, type),

*   Input Type (we provide various options in the dropdown like number, alphanumeric, date, etc.),

*   Prompt Query- What query will the bot ask in the chat, and

*   Maximum Retry - How many times do you want to repeat the query from the user when the user provides the wrong answer.

![Kb172007057564941117](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119260035_Kb17200705756494111720070572224.webp)

*   Click on Add User Input, To get the input user prompt where you can fill the details which you need from your customers like name, numbers, etc.

1.  You can give Name to your user input.

2.  Now give the input type which is Required like name, number and alphanumeric,etc.

3.  Write the Bot queries means the question that bot will ask from the users.

4.  The Max Retry option means How many times bot will ask the option if client fills wrong information.Note: Limit you can set is Min o and max 3.

5.  Click on Save and Next.

![Kb172007057967638172](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119260025_Kb1720070579676381720070572269.webp)

*   You can also create a new input type too. There are two options: The first one is "Blank" and the Second one is "Built-in".

![Kb172007080248814417](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259796_Kb17200708024881441720070801671.webp)

*   In the Blank Option: You can add information as per your requirement.

*     

    *   There are two options: If you select the first option which is "Blank", then you will see there are two value type options. The first one is: 'Dynamic' and the second one is 'Fixed'.

    *   **In Dynamic- The Bot will accept similar or the same values as you will provide in the sample.**

    *   **In the Fixed option- It will accept only the value you have mentioned in the sample, the exact value**

![Kb172007080383195517](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259767_Kb17200708038319551720070801692.webp)

*   For Dynamic Value Type:- We are providing some in-built slots but if a user wants to create any custom slot then they can use the dynamic type.

*   You need to add on 10-15 same types of sample values trained by a bot  
    For Example, we consider NAME as a slot type  
    1st character - u, 2 characters - Om, 3 characters - Joy, 4 characters - Anuj, 5 characters - Raman, 6 character - Rakesh

![Kb172007097171242717](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259795_Kb17200709717124271720070970911.webp)

*   In Fixed: The Value you set the same will show.

*   If you want to take specific 3 to 4 country responses you can give specific names in fixed

*   For example - If your question is from which country you are?

*   India, USA, Australia -

*   If the answer is related to these 3 countries then the bot responds, other than the bot will not reply.

**If you add on the sample values and synonyms for the fixed type, then by default it will pick the sample values at the first attempt and then it will take on the synonyms.**

![Kb172007097326761317](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259887_Kb17200709732676131720070970941.webp)

Click User input type Built-in: Basically, it is the extended functionality we are providing by using the Built-in Input Type. In this functionality, you can verify the input provided by the user of your slot prompt.

**For now, only the Alpha Numeric input type is supported.**

****

![Kb172007100635036117](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259768_Kb17200710063503611720071005685.webp)

Use case: For example:

If you want the user to provide the Postal Code, the business is supporting mainly 3 formats which are: Numeric for India {123456}, Alpha-numeric for UK {GU16 7HF}, and Numeric-numeric for US {1234-12345}. In that case, the business will create the Regex Expression which will support all three postal codes.

![Kb172007100802500317](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259839_Kb17200710080250031720071005712.webp)![Kb172007101008068117](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259805_Kb17200710100806811720071005735.webp)

Once you add this, the input type will start showing in the drop-down of input type,

from there you can select this input type.

*   **Confirmation Response**

This will be sent when all the prompt responses are fulfilled by the user who initiated the chat.

You can add all your slots value.

*   Enter the confirmation sentence you want to show it to your customer.

*   You can also confirm the inputs by writing the name of the inputs, then add colon and enter curly bracket,that will open the drop down of input name, and select the option you want confirmations of.

![Kb172007106285959417](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119260054_Kb17200710628595941720071052716.webp)

*   **Decline Response**

This response is sent to the user when the user declines the intent. For example, for the prompt, 'Do you want to place the order' and the user responds, 'No.'

![Kb172007105367721172](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259741_Kb1720071053677211720071052734.webp)

*   Click to save and the next button.

![Kb172007105638657517](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259991_Kb17200710563865751720071052771.webp)

*   **Functional call:** **\[API Call: It is optional to create it\]**

Here you can add your API that you want to call on action.

Then add the success response that you want to show to the users in case of API success.

Add the failure response for the API

Use case : Then click on save and next

![Kb172007105957965617](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119260029_Kb17200710595796561720071052812.webp)

*   **Closing response**

You can create your closing response with different options like text, button,

product,product list, media, CTA, unassign bot.

Uassign bot means the bot will unassign himself from the chat and agent will be

assigned for the chat.

After completing the conversation this closing response will work.

After that save your response and click on save and next.

![Kb172007106079668917](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259856_Kb17200710607966891720071052835.webp)

****

****

*   After completing all the steps. Click to Build option to save your all steps and create a bot.

![Kb172007105486229717](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259925_Kb17200710548622971720071052861.webp)

*   After clicking on build option, don't go on another tab and wait for a while it will take some time to build a bot.

![Kb172007111100653217](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259975_Kb17200711110065321720071107708.webp)

*   Click to the test bot button on top of your left corner and then test your bot.

![Kb172007110976983717](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259867_Kb17200711097698371720071107735.webp)

*   After clicking the Test bot button - you can see this type of window and test all the steps of intents and all queries which you have added in the flow.

![Kb172007111444290517](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259973_Kb17200711144429051720071107774.webp)

![Kb172007111229229517](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8kTA1q5QXAbN/1770119259954_Kb17200711122922951720071107805.webp)

You can also refer this video: [https://drive.google.com/file/d/1VyxHmEnfNtCoyWBiu3j9vfA-kMcbkGk6/view](https://drive.google.com/file/d/1VyxHmEnfNtCoyWBiu3j9vfA-kMcbkGk6/view)
