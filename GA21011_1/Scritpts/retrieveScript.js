const retrieveForm = document.getElementById("retrieveForm");
const patientIdInput = document.getElementById("patientId");
const patientMessage = document.getElementById("patientMessage");
const patientDetails = document.getElementById("patientDetails");
const patientForm = document.getElementById("patientForm");
const editableFields = [
    "patientSex",
    "patientFirst",
    "patientLast",
    "patientHeight",
    "patientWeight",
    "patientMobile",
    "patientEmail",
    "patientHistory"
];
let currentPatientId = "";

retrieveForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const patientId = patientIdInput.value.trim().toUpperCase();
    const storedPatients = localStorage.getItem("patients") || "[]";
    let patients;

    try {
        patients = JSON.parse(storedPatients);
    } catch {
        patientDetails.hidden = true;
        patientMessage.textContent = "Saved patient data could not be read.";
        return;
    }

    const patient = patients.find(
        (savedPatient) =>
            typeof savedPatient.patientId === "string" &&
            savedPatient.patientId.toUpperCase() === patientId
    );

    if (!patient) {
        patientDetails.hidden = true;
        patientMessage.textContent = `No patient found with ID ${patientId}.`;
        return;
    }

    currentPatientId = patient.patientId;
    patientForm.querySelectorAll("[name]").forEach((field) => {
        field.value = patient[field.name] ?? "";
    });
    patientMessage.textContent = "";
    patientDetails.hidden = false;
});

patientForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const patients = JSON.parse(localStorage.getItem("patients") || "[]");
    const patientIndex = patients.findIndex(
        (patient) => patient.patientId === currentPatientId
    );

    if (patientIndex === -1) {
        patientDetails.hidden = true;
        patientMessage.textContent = "This patient record could not be found.";
        return;
    }

    for (const fieldName of editableFields) {
        patients[patientIndex][fieldName] =
            patientForm.elements[fieldName].value;
    }

    localStorage.setItem("patients", JSON.stringify(patients));
    patientMessage.textContent = `Patient ${currentPatientId} updated.`;
});
