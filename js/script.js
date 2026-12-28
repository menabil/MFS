// ============================================================
// MFS - Payooo | Frontend interactions (Vanilla JS)
// ============================================================

// ---------- Login / Logout ----------
const phnNum = document.getElementById("phnNum");
const pasSw = document.getElementById("pasSw");
const logIn = document.getElementById("logIn");
const homE = document.getElementById("homE");
const secPage = document.getElementById("secPage");
const ouT = document.getElementById("ouT");

logIn.addEventListener("click", () => {
  const phone = phnNum.value;
  const pin = pasSw.value;

  if (phone === "1234" && pin === "1234") {
    alert("Login Successful");
    secPage.removeAttribute("hidden");
    homE.setAttribute("hidden", true);
  } else if (phone === "") {
    alert("Please Give Phone Number");
  } else if (pin === "") {
    alert("Please Give Pin Number");
  } else {
    alert("Wrong Information");
  }

  phnNum.value = "";
  pasSw.value = "";
});

// ---------- Dashboard elements ----------
const welPart = document.getElementById("welPart");
const defPart = document.getElementById("defPart");
const addBtn = document.getElementById("addBtn");
const cashOutPage = document.getElementById("cashOutPage");
const traMoneyPage = document.getElementById("traMoneyPage");
const cupon = document.getElementById("cupon");
const billPage = document.getElementById("billPage");
const tranPage = document.getElementById("tranPage");

// ---------- Sub pages ----------
const addMon = document.getElementById("addMon");
const cashOut = document.getElementById("cashOut");
const transfer = document.getElementById("transfer");
const cuponPage = document.getElementById("cuponPage");
const payBill = document.getElementById("payBill");
const transaction = document.getElementById("transaction");

const subPages = [addMon, cashOut, transfer, cuponPage, payBill, transaction];
const actionCards = [
  addBtn,
  cashOutPage,
  traMoneyPage,
  cupon,
  billPage,
  tranPage,
];

// Hide welcome + all sub pages, then show the selected one
function showSubPage(page) {
  welPart.setAttribute("hidden", true);
  defPart.setAttribute("hidden", true);
  subPages.forEach((item) => item.setAttribute("hidden", true));
  page.removeAttribute("hidden");
}

// Highlight the active action card using the `data-active` Tailwind variant
function setActiveCard(activeCard) {
  actionCards.forEach((card) => {
    card.toggleAttribute("data-active", card === activeCard);
  });
}

// ---------- Logout ----------
ouT.addEventListener("click", () => {
  homE.removeAttribute("hidden");
  secPage.setAttribute("hidden", true);
  phnNum.value = "";
  pasSw.value = "";
  welPart.removeAttribute("hidden");
  defPart.removeAttribute("hidden");
  subPages.forEach((item) => item.setAttribute("hidden", true));
  setActiveCard(null);
});

// ============================================================
// Add Money
// ============================================================
const accNum = document.getElementById("accNum");
const amountSend = document.getElementById("amountSend");
const pinNum = document.getElementById("pinNum");
const addMonBtn = document.getElementById("addMonBtn");
const totalAmount = document.getElementById("totalAmount");

addBtn.addEventListener("click", () => {
  showSubPage(addMon);
  setActiveCard(addBtn);
});

addMonBtn.addEventListener("click", () => {
  const amountTotal = parseInt(totalAmount.innerText);
  const sendAmount = parseInt(amountSend.value);

  if (pinNum.value === "1234") {
    totalAmount.innerText = amountTotal + sendAmount;
  } else if (pinNum.value === "") {
    alert("Please Give Pin Number");
  } else {
    alert("Wrong Information");
  }

  amountSend.value = "";
  pinNum.value = "";
  accNum.value = "";
});

// ============================================================
// Cash Out
// ============================================================
const agentNum = document.getElementById("agentNum");
const cashAmount = document.getElementById("cashAmount");
const pasNum = document.getElementById("pasNum");
const cashBtn = document.getElementById("cashBtn");

cashOutPage.addEventListener("click", () => {
  showSubPage(cashOut);
  setActiveCard(cashOutPage);
});

cashBtn.addEventListener("click", () => {
  const amountTotal = parseInt(totalAmount.innerText);
  const sendAmount = parseInt(cashAmount.value);

  if (pasNum.value === "1234") {
    totalAmount.innerText = amountTotal - sendAmount;
  } else if (pasNum.value === "") {
    alert("Please Give Pin Number");
  } else {
    alert("Wrong Information");
  }

  cashAmount.value = "";
  pasNum.value = "";
  agentNum.value = "";
});

// ============================================================
// Transfer Money
// ============================================================
const tAgentNum = document.getElementById("tAgentNum");
const tCashAm = document.getElementById("tCashAm");
const tPass = document.getElementById("tPass");
const sendBtn = document.getElementById("sendBtn");

traMoneyPage.addEventListener("click", () => {
  showSubPage(transfer);
  setActiveCard(traMoneyPage);
});

sendBtn.addEventListener("click", () => {
  const amountTotal = parseInt(totalAmount.innerText);
  const sendAmount = parseInt(tCashAm.value);

  if (tPass.value === "1234") {
    totalAmount.innerText = amountTotal - sendAmount;
  } else if (tPass.value === "") {
    alert("Please Give Pin Number");
  } else {
    alert("Wrong Information");
  }

  tCashAm.value = "";
  tPass.value = "";
  tAgentNum.value = "";
});

// ============================================================
// Get Bonus (Coupon)
// ============================================================
const cuponNum = document.getElementById("cuponNum");
const cuponbtn = document.getElementById("cuponbtn");

cupon.addEventListener("click", () => {
  showSubPage(cuponPage);
  setActiveCard(cupon);
});

cuponbtn.addEventListener("click", () => {
  const amountTotal = parseInt(totalAmount.innerText);

  if (cuponNum.value === "1234") {
    totalAmount.innerText = amountTotal + 500;
  } else if (cuponNum.value === "") {
    alert("Please Give Pin Number");
  } else {
    alert("Wrong Information");
  }

  cuponNum.value = "";
});

// ============================================================
// Pay Bill
// ============================================================
const billNum = document.getElementById("billNum");
const billAmo = document.getElementById("billAmo");
const billpin = document.getElementById("billpin");
const payBtn = document.getElementById("payBtn");

billPage.addEventListener("click", () => {
  showSubPage(payBill);
  setActiveCard(billPage);
});

payBtn.addEventListener("click", () => {
  const amountTotal = parseInt(totalAmount.innerText);
  const sendAmount = parseInt(billAmo.value);

  if (billpin.value === "1234") {
    totalAmount.innerText = amountTotal - sendAmount;
  } else if (billpin.value === "") {
    alert("Please Give Pin Number");
  } else {
    alert("Wrong Information");
  }

  billAmo.value = "";
  billpin.value = "";
  billNum.value = "";
});

// ============================================================
// Transaction History
// ============================================================
tranPage.addEventListener("click", () => {
  showSubPage(transaction);
  setActiveCard(tranPage);
});
