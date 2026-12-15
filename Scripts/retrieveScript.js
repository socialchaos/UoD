const retrieveForm = document.getElementById('retrieveForm');
const patientIdInput = document.getElementById('patientId');
const patientMessage = document.getElementById('patientMessage');
const patientDetails = document.getElementById('patientDetails');
const patientForm = document.getElementById('patientForm');
const deletePatient = document.getElementById('deletePatient');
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
    // AI assisted debugging, Output wasn't showing patient IDs correctly.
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
    document.getElementById('patientDisplayId').value = patient.patientId;
    document.getElementById('patientDOB').value = patient.patientDOB || "";
    editableFields.forEach(field => {
        const input = document.getElementById(field);
        if (input) {
            input.value = patient[field] || "";
        }
    });

    calculateBMI();
});

patientForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (!currentPatientId) {
        patientMessage.textContent = "Retrieve a patient before updating.";
        return;
    }

    let patients;
    try {
        patients = JSON.parse(localStorage.getItem("patients") || "[]");
    } catch {
        patientMessage.textContent = "Error reading patient information.";
        return;
    }

    if (!Array.isArray(patients)) {
        patientMessage.textContent = "Patient records are invalid; information was not updated.";
        return;
    }

    const patientIndex = patients.findIndex(patient =>
        patient && typeof patient.patientId === "string" &&
        patient.patientId.toUpperCase() === currentPatientId
    );
    if (patientIndex === -1) {
        patientMessage.textContent = "Patient not found; information was not updated.";
        return;
    }

    const updatedPatient = { ...patients[patientIndex] };
    editableFields.forEach(field => {
        updatedPatient[field] = document.getElementById(field).value;
    });
    patients[patientIndex] = updatedPatient;

    try {
        localStorage.setItem("patients", JSON.stringify(patients));
    } catch {
        patientMessage.textContent = "Could not save patient information.";
        return;
    }
    // added to reset form and hide details after update
    patientForm.reset();
    patientDetails.hidden = true;
    currentPatientId = "";
    alert("Patient File Updated");
    patientMessage.textContent = "Patient File Updated";
});

deletePatient.addEventListener('click', function() {
    if (!currentPatientId) {
        patientMessage.textContent = "Retrieve a patient before deleting.";
        return;
    }

    let patients;
    try {
        patients = JSON.parse(localStorage.getItem("patients") || "[]");
    } catch {
        patientMessage.textContent = "Error reading patient information.";
        return;
    }

    if (!Array.isArray(patients)) {
        patientMessage.textContent = "Patient records are invalid; patient was not deleted.";
        return;
    }

    const matches = patients.reduce((indexes, patient, index) => {
        if (patient && typeof patient.patientId === "string" &&
            patient.patientId.toUpperCase() === currentPatientId) {
            indexes.push(index);
        }
        return indexes;
    }, []);

    if (matches.length !== 1) {
        patientMessage.textContent = matches.length === 0
            ? "Patient not found; patient was not deleted."
            : "Multiple patients have this ID; patient was not deleted.";
        return;
    }

    if (!confirm(`Delete patient ${currentPatientId}? This cannot be undone.`)) {
        return;
    }

    patients.splice(matches[0], 1);
    try {
        localStorage.setItem("patients", JSON.stringify(patients));
    } catch {
        patientMessage.textContent = "Could not delete patient information.";
        return;
    }

    patientForm.reset();
    patientDetails.hidden = true;
    currentPatientId = "";
    patientMessage.textContent = "Patient deleted.";
});