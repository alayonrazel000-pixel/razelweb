 document.addEventListener('DOMContentLoaded', function() { 
    
            const submitButton = document.getElementById ('submit');
            const emailInput = document.getElementById ('email');
            const passwordInput = document.getElementById ('password');

            submitButton.addEventListener ('click', function() {
                const emailValue = emailInput.value;
                const passwordValue = passwordInput.value;

                if (emailValue && passwordValue) {
                    alert ('Success!');
 
                 
                } else {
                    alert ('Error: please enter both email and password.');
                }
            
                })
 
            })

      
       
 
