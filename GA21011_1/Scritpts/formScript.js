// Script for enter.html 
const form = document.getElementById("patientForm");
const patientIdField = document.getElementById("patientId");
const dobField = document.getElementById("patientDOB");

form.addEventListener("submit", (event) => {
    event.preventDefault(); // Reset default form submission behavior

    const patients = JSON.parse(localStorage.getItem("patients") || "[]");
    const dob = dobField.value;
    const [year, month, day] = dob.split("-");
    const datePart = `${month}${day}${year.slice(-2)}`;
    // Used AI to generate unique patient ID based on DOB and sequence number
    const sequence = patients.filter((patient) => patient.patientDOB === dob).length + 1;
    const patientId = `CHI${datePart}${String(sequence).padStart(2, "0")}`;
    const patient = Object.fromEntries(new FormData(form).entries());
    patient.patientId = patientId;

    patients.push(patient);
    localStorage.setItem("patients", JSON.stringify(patients));

    patientIdField.value = patientId;
    alert(`Patient saved with ID ${patientId}`);
});