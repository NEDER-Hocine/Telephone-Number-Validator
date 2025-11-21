const userInput = document.getElementById("user-input");
  const checkBtn = document.getElementById("check-btn");
  const clearBtn = document.getElementById("clear-btn");
  const resultsDiv = document.getElementById("results-div");

const phoneNumberChecker = () => {
  if (!userInput.value) {
    alert("Please provide a phone number");
    return;
  }
  const phoneRegex = /^(1|1\s)?(\(\d{3}\)(\s)?|\d{3}(\-|\s)?)\d{3}(\-|\s)?\d{4}$/;
  if (userInput.value.match(phoneRegex)) {
    resultsDiv.innerHTML += `<p id="valid">Valid US number: ${userInput.value}</p>`;
  } else {
    resultsDiv.innerHTML += `<p id="invalid">Invalid US number: ${userInput.value}</p>`;
  }
}

checkBtn.addEventListener("click", phoneNumberChecker);

clearBtn.addEventListener("click", () => {
  resultsDiv.innerText = "";
});

document.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    phoneNumberChecker();
  }
});