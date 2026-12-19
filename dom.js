// REGISTER FUNCTION
function getdata(){
  let name = document.getElementById("name").value
  let email = document.getElementById("mail").value
  let password = document.getElementById("pass").value
  let number = document.getElementById("number").value
  let country = document.getElementById("country").value
  let gender = document.querySelector('input[name="gender"]:checked')?.value
  let address = document.getElementById("address").value

  if(name=="" || email=="" || password=="" || number=="" || country=="" || !gender || address==""){
    Swal.fire({
     title: "Validation Error!",
     text: "Fill Out All Inputs!",
     icon: "error"
     });
  }
  else{
     Swal.fire({
     title: "Account Created !",
     text: "Your Account Is Created....!",
     icon: "success"
     }).then(() => {
    window.location.href = "login.html"
  });

       localStorage.setItem("name", name)
  localStorage.setItem("email", email)
  localStorage.setItem("password", password)
  localStorage.setItem("number", number)
  localStorage.setItem("country", country)
  localStorage.setItem("gender", gender)
  localStorage.setItem("address", address)
  }
}

// LOGIN FUNCTION
function login(){
  let loginmail = document.getElementById("mail").value
  let loginpassword = document.getElementById("pass").value

  if(loginmail=="" || loginpassword==""){
        Swal.fire({
     title: "Validation Error!",
     text: "Fill Out All Inputs!",
     icon: "error"
     });
  }
  else{
    let registermail = localStorage.getItem("email")
  let registerpassword = localStorage.getItem("password")
   if(registermail == loginmail && registerpassword == loginpassword){
     localStorage.setItem("isLoggedIn", "true")
     Swal.fire("Login Successful!").then(() => {
    window.location.href = "home.html"
  })
  }
  
  else {
    alert("Invalid User!")
  }
  }

}
// LOGOUT FUNCTION
// Navbar login & logout
function checkLogin(){
  let buttons = document.getElementById("authButtons")
  if(!buttons) return

  let isLoggedIn = localStorage.getItem("isLoggedIn")

  if(isLoggedIn == "true"){
    buttons.innerHTML = `<button class="btn botton" onclick="logout()" type="button">LOGOUT</button>`
  } else {
    buttons.innerHTML = `
      <a href="login.html" class="btn botton me-2">SIGNIN</a>
      <a href="register.html" class="btn botton">SIGNUP</a>
    `
  }
}
checkLogin()

// LOGOUT FUNCTION
function logout(){
   localStorage.removeItem("isLoggedIn")
  window.location.href = "login.html"
}
// LIVE DATE AND TIME + LOCATION
function updateTicker() {
    const now = new Date()
    document.getElementById("datePart").textContent = "📅 Date: " + now.toLocaleDateString()
    document.getElementById("timePart").textContent = "🕒 Time: " + now.toLocaleTimeString()
}
updateTicker()
setInterval(updateTicker, 1000)

// GEOLOCATION
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            let lat = position.coords.latitude.toFixed(2)
            let lon = position.coords.longitude.toFixed(2)
            document.getElementById("locationPart").textContent = "📍 Coordinates: " + lat + ", " + lon
        },
        () => {
            document.getElementById("locationPart").textContent = "📍 Location: Not Allowed"
        }
    )
}