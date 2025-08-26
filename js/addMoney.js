document.getElementById('btn_add_money').addEventListener('click', function(event){
    event.preventDefault();
    console.log('addeing Money ');
    
    const addMoney = document.getElementById('input_add_money').value;
    const addMoneyNumber = parseFloat(addMoney);

    const pinNumber = document.getElementById('input_pin_number').value;

    console.log(addMoney, pinNumber);

    // wrong way to verify pin
    if(pinNumber === '1234'){

        const balance = document.getElementById('account_balance').innerText;
        const balaceNumber = parseFloat(balance);

        const newBalance = addMoneyNumber + balaceNumber;

        document.getElementById('account_balance').innerText = newBalance;
        
    }
    else{
        alert('Faield to add Money.')
    }
    
})