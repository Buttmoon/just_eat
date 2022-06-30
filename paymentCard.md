4300 0000 0000 0777
Enter the test card details in the payment form
Get the result of the "Paid" payment
>> passed 
5000 0000 0000 0009
Enter the test card details in the payment form
Get the result of the "Failed to pay" payment. There are not enough funds on the card
>> passed (no credit)
4000 0000 0000 0119
Enter the test card details in the payment form
Get the result of the payment "Paid"
Cancel the payment in the "Operations" section or call the Cancel method and pass the PaymentID received by the Init method to it
>> passed
4000 0000 0000 0101
Together with the payment, pass additional attributes to generate a receipt
Enter the test card details in the payment form
Get the result of the "Paid" payment
>X error (params not enough)
5000 0000 0000 0108
Together with the payment, pass additional attributes to generate a receipt
Enter the test card details in the payment form
Get the result of the payment "Paid"
Cancel the payment in the "Operations" section or call the Cancel method and pass the PaymentID received by the Init method to it
>X error
real: