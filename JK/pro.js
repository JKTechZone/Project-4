document.getElementById('SUBMIT').addEventListener('click', function(e)
 {
    e.preventDefault(); 

    const user = document.getElementById('USERNAME').value;
    const pass = document.getElementById('PASSWORD').value;
    const message = document.getElementById('result');

    if (user === 'Jayanth' && pass === 'Jayanth@123') 
    {
        message.textContent = 'LOGIN SUCCESSFUL';
       
    }
     else
      {
        message.textContent = 'WRONG';
       
    }
});
