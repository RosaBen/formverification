

const messages = {
  not_empty: "Tous les champs doivent etre renseignes",
  firstnameLength: "Le prenom doit avoir au moins 3 caracteres",
  email_valid: "L'email doit avoir un format valide",
  email_confirm: "Les champs emails ne correspondent pas",
  pwdLength: "Le mot de passe doit contenir au moins 6 caracteres",
  pwd_confirm: "Les champs mots de passe ne correspondent pas",
  ageOlder: "Vous devez etre majeur pour vous inscrire",
  cguNotchecked: "Vous devez accepter les CGU",
  successForm: "Votre demande a bien ete envoyee"
};

const borderStyles = {
  success: "3px solid green",
  warning: "3px solid orange",
  alert: "3px solid red"
};

// alert messages
function showPopup(message) {
  const popup = document.getElementById("popup");
  const msg = document.getElementById("popup-message");
  msg.textContent = message;
  popup.classList.remove("hidden");
}

document.getElementById("popup-close").addEventListener("click", function () {
  document.getElementById("popup").classList.add("hidden");
})

// Aucun des champs ne devra être vide.
function notEmpty() {
  let valid = true;
  const inputs = document.querySelectorAll("input");
  inputs.forEach(input => {
    if (input.value.trim() === "" && input.type !== "checkbox") {
      input.style.border = borderStyles.alert;
      valid = false;
    }
  });
  if (!valid) showPopup(messages.not_empty);
  return valid;
}

// Le prénom doit faire au minimum 3 lettres
function firstnameNotShort() {
  const firstname = document.getElementById("first_name");
  if (firstname.value.length < 3) {
    firstname.style.border = borderStyles.warning;
    showPopup(messages.firstnameLength);
    return false;
  }
  return true;
}

// L'email et sa confirmation doivent être les mêmes
// L'email doit avoir le format classique d'un email
function emailValide() {
  const email = document.getElementById("email");
  const emailConfirm = document.getElementById("email_confirmation");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    email.style.border = borderStyles.warning;
    showPopup(messages.email_valid)
    return false;
  }
  if (email.value !== emailConfirm.value) {
    emailConfirm.style.border = borderStyles.warning;
    showPopup(messages.email_confirm)
    return false;
  }
  return true;
}

// Le password et sa confirmation également
function passwordValid() {
  const pwd = document.getElementById("password");
  const pwdConfirm = document.getElementById("password_confirmation");
  if (pwd.value.length < 6) {
    pwd.style.border = borderStyles.warning;
    showPopup(messages.pwdLength)
    return false;
  }
  if (pwd.value !== pwdConfirm.value) {
    pwdConfirm.style.border = borderStyles.warning;
    showPopup(messages.pwd_confirm)
    return false;
  }
  return true;
}

function older18() {
  const age = document.getElementById("age");
  if (parseInt(age.value, 10) < 18) {
    age.style.border = borderStyles.warning;
    showPopup(messages.ageOlder)
    return false;
  }
  return true;
}
function cguAccepted() {
  const cgu = document.getElementById("cgu");
  if (!cgu.checked) {
    cgu.style.outline = borderStyles.warning;
    showPopup(messages.cguNotchecked);
    return false;
  }
  return true;
}
// Si l'ensemble du formulaire est valide, une fois le formulaire envoyé, l'utilisateur est redirigé vers une autre page HTML lui confirmant que sa demande a bien été prise en compte.
function redirect() {
  showPopup(messages.successForm)
  setTimeout(() => {
    window.location.href = "FormSent.html";
  }, 1500);
}

// Ajout de l'écouteur d'événement sur le formulaire
document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();
  let valid = true;

  if (!notEmpty()) valid = false;
  if (!firstnameNotShort()) valid = false;
  if (!emailValide()) valid = false;
  if (!passwordValid()) valid = false;
  if (!older18()) valid = false;
  if (!cguAccepted()) valid = false;

  if (valid) {
    redirect();
  }
});
