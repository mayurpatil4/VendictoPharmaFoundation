async function submitVolunteerForm(event) {
  event.preventDefault();
  const volunteer = {
    name: document.getElementById("volunteer-name").value,
    gender: document.getElementById("gender").value,
    email: document.getElementById("volunteer-email").value,
    contact: document.getElementById("volunteer-contact").value,
    profession: document.getElementById("profession").value,
    location: document.getElementById("location").value,
    message: document.getElementById("message").value,
  };

  const successReply = document.getElementById("success-reply");
  const failureReply = document.getElementById("failure-reply");

  console.log(volunteer);

  try{
    const response = await fetch("https://vendicto-backend.onrender.com/volunteers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(volunteer),
  });

  
  console.log(response);
  if (response.ok) {
    successReply.classList.remove("d-none");
    failureReply.classList.add("d-none");
  } else {
    failureReply.classList.remove("d-none");
    successReply.classList.add("d-none");
  }
    
  }
  catch(e){
    failureReply.classList.remove("d-none");
    successReply.classList.add("d-none");
  }
}
document
  .getElementById("v-submit")
  .addEventListener("click", submitVolunteerForm);

// function sendSuccessMessage()
