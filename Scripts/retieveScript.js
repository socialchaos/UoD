const retrieveForm = document.getElementById('retrieveForm');
const patientIdInput = document.getElementById('patientId');
const patientMessage = document.getElementById('patientMessage');
const patientDetails = document.getElementById('patientDetails');
const patientForm = document.getElementById('patientForm');
const editableFields = [
    "patientSex",
    "patientFirst",
    "patientLast",
    "patientWeight",
    "patientHeight",
    "patientMobile",
    "patientEmail",
    "patientHistory"
];
let currentPatientId = "";

retrieveForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const patientId = patientIdInput.value.trim().toUpperCase();//trim and convert to uppercase
    const storedPatient = localStorage.getItem("patients") || "[]";// If ID = stored data is not found, use empty array as default
    let patients;

    try {
        patients = JSON.parse(storedPatient);
    } catch {
        patientDetails.hidden = true;
        patientMessage.textContent = "Error retrieving patient information.";
        return;
    
    }
    // AI assisted debugging
    // console.log("Patients array:", patients);
    // console.log("Looking for ID:", patientId);

    const patient = patients.find(p => p.patientId && p.patientId.toUpperCase() === patientId);
    if (!patient) {
        patientDetails.hidden = true;
        patientMessage.textContent = "Patient not found.";
        console.log("Available patient IDs:", patients.map(p => p.patientId));
        return;
    }

    currentPatientId = patientId;
    patientMessage.textContent = "";
    patientDetails.hidden = false;
    editableFields.forEach(field => {
        const input = document.getElementById(field);
        if (input) {
            input.value = patient[field] || "";
        }
    });
});