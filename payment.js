document.getElementById("summaryName").textContent =
localStorage.getItem("fullName") || "-";

document.getElementById("summaryGrade").textContent =
localStorage.getItem("grade") || "-";

document.getElementById("summaryEmail").textContent =
localStorage.getItem("email") || "-";

document.getElementById("summaryPhone").textContent =
localStorage.getItem("phone") || "-";