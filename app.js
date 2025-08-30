// Assumes 'countryList' is defined in another script file

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
// This selector now targets your <input> element
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// **MODIFIED FUNCTION**
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  // Update the placeholder to show loading status
  msg.placeholder = "Getting exchange rate...";

  const API_KEY = "dbda4c4ba06d259b3008dde1";
  const URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurr.value}`;

  try {
    let response = await fetch(URL);
    if (!response.ok) {
        throw new Error(`Network response was not ok`);
    }
    let data = await response.json();
    let rate = data.conversion_rates[toCurr.value];

    if (!rate) {
        throw new Error(`Rate for ${toCurr.value} not found.`);
    }

    let finalAmount = amtVal * rate;
    
    // **CHANGE: Update the placeholder with the result**
    msg.placeholder = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

  } catch (error) {
    // Update the placeholder to show the error
    msg.placeholder = "Couldn't get exchange rate.";
    console.error("Fetch Error:", error);
  }
};

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});