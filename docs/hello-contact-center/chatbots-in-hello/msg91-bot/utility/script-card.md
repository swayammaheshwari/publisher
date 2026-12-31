---
source: "msg91-help"
title: "Script Card"
description: "Configure script cards in MSG91 efficiently and securely. Run custom scripts, process data, and automate actions within chatbot flows reliably today."
---

In this tutorial we will be guiding you through how to use the utility script to run APIs. 

## **UTILITY SCRIPT**

*   Use **Utilities** to add custom logic or scripts using JavaScript. You can execute APIs and display responses based on your logic.

*   To create additional nodes in the utility script, you need to include return statements with string variables. For example, writing **return "true";** will generate a node named "true." 

*   The fallback node is a default node created to handle the flow when the utility script fails to run at any situation.

*   Multiple nodes can be created as per the requirement. 

*   In order to display the response of the api in further flow, one can use the \__flow_\_variables.variable\_name.

*    To display this variable in any other card one can write the variable as {{variable\_name}} and present it to the end user

*   Also kindly use the fetch function to call apis and perform crud operations.

You can refer this [link](https://github.com/vdespa/introduction-to-postman-course/blob/main/simple-books-api.md) for the API documentation 

## GET- Return status of the API

1.  In order to run an API we must write the API using the fetch function in javascript.

    ![AD\_4nXcaBbuVprVhIdn-](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363575_image_1770119363421.webp)
2.  The API is written within the fetch function along with the method and other headers.

3.  The response of the API is stored in a “result” named variable.

    ![AD\_4nXfcEPdUkN\_jVzCm](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363625_image_1770119363450.webp)
4.  According to the api response the result stores { “status”: “OK”} .

5.  In order to display the value of the status, create a variable using flow variables and store the value of the key you wish to

    _\_flow\__variables.status = result.status;

6.  To create further flow we return string variables which create nodes to connect further cards.

7.  Hence write return “result”;

8.  To display the response of the API , drag Send a Message card.

9.  Use **{{status}}** to display the value of the status variable received through the api call

## GET- Get a single Book

1.  Use Ask a text card to ask the user the Id of the book he wishes to view.

2.  Create a variable as book\_Id and store the user input in this variable.

3.  Drag and utility script card and write the below code to execute the API

    ![AD\_4nXegZH3HDC1U1N8c](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363572_image_1770119363426.webp)
4.  Store the response in the result variable as shown below

    ![AD\_4nXewu5YSf\_U-pJju](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363528_image_1770119363432.webp)
5.  Use flow variables to store the api responses and display in the further cards

    ![AD\_4nXfHBQKdLuSp092h](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363602_image_1770119363511.webp)
6.  Refer the below send a message card to view the variables to the end user

    ![AD\_4nXdQuCfx3\_Z6tT\_h](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363630_image_1770119363527.webp)

    ## POST- Submit an Order

    1.  In order to place an order create two variables as bookId and customer\_name and get their user input values from the user

    2.  Once obtained, drag the utility script card and write the below script

    3.  Begin by creating a headers method and writing the authentication key as provided in the API doc

        ![AD\_4nXe4XVxrYptFy-C-](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363584_image_1770119363461.webp)

    4.  Next use the stringify method in json to store the user inputs in the variables as shown below

        ![AD\_4nXcLHYsAeCGWmSFf](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363589_image_1770119363479.webp)

    5.  Now implement the api using the fetch function in json as shown below

        ![AD\_4nXd\_el0U3VZWmiTf](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363591_image_1770119363478.webp)

    6.  Save the results using the flow variables and display them in further cards as shown below

        ![AD\_4nXcc5IRtxu218Ef1](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363593_image_1770119363480.webp)
    7.  ![AD\_4nXfi\_\_v2p4Lyaf8f](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/rzOY4ggluOAF/1770119363595_image_1770119363502.webp)
