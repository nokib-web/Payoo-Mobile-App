// addmoney
const validPin = 1234;

document.getElementById('add-money-btn').addEventListener('click', function(event){
    event.preventDefault()
    const bank = document.getElementById('bank').value 
    const accountNumber = document.getElementById('account-number').value 
    const amount = parseInt(document.getElementById('add-amount').value )
    const pin = parseInt(document.getElementById('add-pin').value)

    // console.log( bank, accountNumber, amount, pin)

    const availableBalance = parseInt( document.getElementById('available-balance').innerText)
    // console.log(availableBalance)

    if(accountNumber.length<11){
        alert('please provide a valid account number')
        return;
    }

    if(pin != validPin){
        alert('Please provide valid pin')
        return;
    }

    const totalNewAvailableBalance = amount+availableBalance

    document.getElementById('available-balance').innerText = totalNewAvailableBalance
})

// cashout money feature adjustment

// togglink feature

document.getElementById("add-button").addEventListener('click', function(){
    document.getElementById("cash-out-parent").style.display = "none"
    document.getElementById( "add-money-parent").style.display = "block"
    
})
document.getElementById("cashout-button").addEventListener('click', function(){
    document.getElementById("add-money-parent").style.display = "none"
    document.getElementById( "cash-out-parent").style.display = "block"

})






// logout feature

document.getElementById('logout').addEventListener('click', function(){
    window.location.href = "./index.html"
})