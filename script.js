const passwordInput = document.getElementById("password");
const strengthFill = document.getElementById("strength-fill");
const strengthText = document.getElementById("strength-text");

passwordInput.addEventListener("input", checkStrength);

function checkStrength() {
  const password = passwordInput.value;

  let score = 0;

  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);


  updateRequirement("length", hasLength);
  updateRequirement("uppercase", hasUpper);
  updateRequirement("lowercase", hasLower);
  updateRequirement("number", hasNumber);
  updateRequirement("symbol", hasSymbol);


  score = [hasLength, hasUpper, hasLower, hasNumber, hasSymbol]
    .filter(Boolean).length;

  updateStrength(score);
}

function updateRequirement(id, condition) {
  const element = document.getElementById(id);
  element.textContent = condition
    ? element.textContent.replace("Wrong", "Correct")
    : element.textContent.replace("Correct", "Wrong");
}

function updateStrength(score) {
  let color = "";
  let text = "";

  switch(score) {
    case 0:
    case 1:
      color = "red";
      text = "Weak";
      break;
    case 2:
    case 3:
      color = "orange";
      text = "Medium";
      break;
    case 4:
    case 5:
      color = "limegreen";
      text = "Strong";
      break;
  }

  strengthFill.style.width = (score * 20) + "%";
  strengthFill.style.background = color;
  strengthText.textContent = "Strength: " + text;
}