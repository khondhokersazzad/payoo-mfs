//Add Money Button

document.getElementById('addMoneyBtn').addEventListener('click',function(e){
  e.preventDefault();
  
  let availableBalance = parseInt(document.getElementById('available-balance').innerText);
  let account = document.getElementById('account').value;
  let addMoney = parseInt(document.getElementById('add-money').value);
  let pin = parseInt(document.getElementById('pin').value);

  const validpin = 1234;

  if( account.length < 11){
    alert('Please Provide Valid Bank account number');
    return;
  }

  if( pin !== validpin ){
    alert('Please Provide Valid Pin');
    return;
  }

  let totalBalance = availableBalance + addMoney;

  document.getElementById('available-balance').innerText = totalBalance;
})

//Withdraw Money Section
document.getElementById('withdrawMoneyBtn').addEventListener('click', function(e){
  e.preventDefault();
  let availableBalance = document.getElementById('available-balance').innerText;
  let agent = document.getElementById('agent').value;

  let WithdrawMoney = document.getElementById('withdraw').value;
  let withdrawPin = parseInt(document.getElementById('withdraw-pin').value);

  const validpin = 1234;

  if( agent.length < 11){
    alert('Please Provide Valid Agent number');
    return;
  }

  if( withdrawPin !== validpin ){
    alert('Please Provide Valid Pin');
    return;
  }
  
  let totalBalance = availableBalance - WithdrawMoney;



  document.getElementById('available-balance').innerText = totalBalance;
  console.log(totalBalance);
})



//TOGGLE SECTION

//Default view (What user see upon login)
  document.getElementById('add-money-section').style.display = 'none';
  document.getElementById('cash-out-section').style.display = 'block';



//addmoney toggle
document.getElementById('add-money-icon').addEventListener('click',function(){
  document.getElementById('cash-out-section').style.display = 'none';
  document.getElementById('add-money-section').style.display = 'block';
  //console.log('Click');
})

//cashout toggle
document.getElementById('cash-out-icon').addEventListener('click',function(){
  document.getElementById('add-money-section').style.display = 'none';
  document.getElementById('cash-out-section').style.display = 'block';
  //console.log('Click');
})
