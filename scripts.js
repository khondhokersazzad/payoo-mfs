document.getElementById('loginBtn').addEventListener('click',function (e){
  e.preventDefault(); // Used for stopping auto reload when clicking a submit button of form 
  
  let mobileNumberDefault = 1234567890;
  let pinNumberDefault = 1234;


  let mobileNumber = document.getElementById('mobile-number');
  let mobileNumberValue = mobileNumber.value;
  let mobileNumberValueConverted = parseInt(mobileNumberValue);

  let pinNumber = document.getElementById('pin-number');
  let pinNumberValue = pinNumber.value;
  let pinNumberValueConverted = parseInt(pinNumberValue);

  if(mobileNumberValueConverted === mobileNumberDefault && pinNumberValueConverted === pinNumberDefault){
    window.location.href = './home.html';
  }
  else{
    console.log('Invalid Credentials');
  }
})

