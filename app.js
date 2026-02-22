 
//  JS Login Logic
 
 document.getElementById("login-btn").addEventListener("click",function () {
          const inputName = document.getElementById("inputName").value.trim();
          const inputEmail = document.getElementById("inputEmail").value.trim();
          const inputPin = document.getElementById("inputPin").value.trim();

          
          // Check empty fields
          if (inputName === "" || inputEmail === "" || inputPin === "") {
            alert("All fields are required!");
            return;
          }

          // optional: simple email validation
          if (!inputEmail.includes("@")) {
            alert("Enter valid email");
            return;
          }

          // optional: pin check 4 degits
          if (inputPin.length !== 4 || isNaN(inputPin)) {
            alert("PIN must be 4 digits!");
            return;
          }

          // if all correct
          alert("login successful!");

          window.location.href = "home.html";
        });