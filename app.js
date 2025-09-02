let base_URL =
  "https://v6.exchangerate-api.com/v6/16833f06314314e0b014086c/pair/";
const dropdowns = document.querySelectorAll(".dropdown select");
window.addEventListener("load", () => {

  updateExchangeRate();
});
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
for (let select of dropdowns) {
  for (let currency in countryList) {
    let option = document.createElement("option");
    option.textContent = currency;
    if (select.name === "from" && currency === "USD") {
      option.selected = true;
    }
    if (select.name === "to" && currency === "INR") {
      option.selected = true;
    }
    select.append(option);
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}
const updateFlag = (element) => {
  let currency = element.value;
  let countryCode = countryList[currency];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});
let updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }
  let URL = `${base_URL}${fromCurr.value}/${toCurr.value}`;
  let fromAmt = amtVal;
  let msgElement = document.querySelector(".msg");
  let fromCurrency = document.querySelector(".from select").value;
  let toCurrency = document.querySelector(".to select").value;

  let response = await fetch(URL);
  let data = await response.json();
  let rate = data.conversion_rate;
  msgElement.innerHTML = `${fromAmt} ${fromCurrency}= ${fromAmt * rate}`;
};
