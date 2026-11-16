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
    editableFields.forEach(field => {
        const input = document.getElementById(field);
        if (input) {
            input.value = patient[field] || "";
        }
    });

    const height = patient.patientHeight; //creating constant for height
    const weight = patient.patientWeight; //creating constant for weight
    if (height && weight) { //Checking values before calculating BMI
        const bmi = weight / (height / 100) ** 2; //height / 100 to convert cm to meters before squaring
        
        const bmiCategory = bmi < 18.5 ? "Underweight" :
                            bmi < 24.9 ? "Normal weight" :
                            bmi < 29.9 ? "Overweight" :
                            bmi >= 30 ? "Obese" :
            
        document.getElementById('patientBmi').value = bmi.toFixed(2);
    } else {
        document.getElementById('patientBmi').value = "";
    }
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

    patientMessage.textContent = "Patient information updated successfully.";
});