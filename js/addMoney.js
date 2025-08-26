document.getElementById('btn_add_money').addEventListener('click', function(event){
    event.preventDefault();
    console.log('addeing Money ');
    
    const addMoney = document.getElementById('input_add_money').value;
    const pinNumber = document.getElementById('input_pin_number').value;
    console.log(addMoney, pinNumber);
    
})