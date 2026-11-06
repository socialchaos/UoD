// Script for enter.html 
const pIdField = document.getElementById("patientId");
var pFNField = document.getElementById("patientFirst");
var pLNField = document.getElementById("patientLast");
const pDOBField = document.getElementById("paitentDOB");
var pHField = document.getElementById("patientHeight");
var pWField = document.getElementById("patientWeight");
var pSField = document.getElementById("patientSex");
const pSABField = document.getElementById("patientSexBirth");
var pMField = document.getElementById("patientMobile");
var pEField = document.getElementById("patientEmail");
var pHField = document.getElementById("patientHistory");
//Submit and Store - With auto genration of Patient ID
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const patients = JSON.parse(localStorage.getItem("patients") || "[]");
    const dob = pDOBField.value;
    const [year, month, day] = dob.split("-");
    const datePart = `${month}${day}${year.slice(-2)}`;

    const sequence =
        patients.filter((patient) => patient.patientDOB === dob).length + 1;
    const patientId = `CHI${datePart}${String(sequence).padStart(2, "0")}`;

    const patient = Object.fromEntries(new FormData(form).entries());
    patient.patientId = patientId;

    patients.push(patient);
    localStorage.setItem("patients", JSON.stringify(patients));

    idField.value = patientId;
    alert(`Patient saved with ID ${patientId}`);
});