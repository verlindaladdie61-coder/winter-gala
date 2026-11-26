const parentConsent = document.getElementById("parentConsent");
const liabilityConsent = document.getElementById("liabilityConsent");
const continueBtn = document.getElementById("continueBtn");

function checkAgreement(){

    if(parentConsent.checked && liabilityConsent.checked){

        continueBtn.disabled = false;
        continueBtn.classList.add("enabled");

    }else{

        continueBtn.disabled = true;
        continueBtn.classList.remove("enabled");

    }

}

parentConsent.addEventListener("change", checkAgreement);
liabilityConsent.addEventListener("change", checkAgreement);

continueBtn.addEventListener("click", function () {
    localStorage.setItem("fullName", document.getElementById("fullname").value);

    localStorage.setItem("email", document.getElementById("email").value);

    localStorage.setItem("phone", document.getElementById("phone").value);

    localStorage.setItem("grade", document.getElementById("grade").value);

    window.location.href = "payment.html";

});