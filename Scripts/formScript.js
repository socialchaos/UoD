// //Scipt for handling patient form submission. With local storage support.
// //Code below is for testing patientForm functionality, and will be commented out.
// console.log('formScript.js loaded');
// const form = document.getElementById('patientForm');
// const patientIdInput = document.getElementById('patientId');
// const patientFirstInput = document.getElementById('patientFirst');
// const patientLastInput = document.getElementById('patientLast');
// const patientDOBInput = document.getElementById('patientDOB');
// const patientSexInput = document.getElementById('patientSex');
// const patientHeightInput = document.getElementById('patientHeight');
// const patientWeightInput = document.getElementById('patientWeight');
// const patientMobileInput = document.getElementById('patientMobile');
// const patientEmailInput = document.getElementById('patientEmail');
// const patientHistoryInput = document.getElementById('patientHistory');

// form.addEventListener('submit', function(event) {
//     event.preventDefault();
//     const patientData = {
//         id: patientIdInput.value,
//         firstName: patientFirstInput.value,
//         lastName: patientLastInput.value,
//         dob: patientDOBInput.value,
//         sex: patientSexInput.value,
//         height: patientHeightInput.value,
//         weight: patientWeightInput.value,
//         mobile: patientMobileInput.value,
//         email: patientEmailInput.value,
//         history: patientHistoryInput.value
//     };
//     localStorage.setItem('patientData', JSON.stringify(patientData));
//     console.log(JSON.stringify(patientData, null, 2));
//     alert('Patient information saved successfully.');
//     form.reset();
// });
//constant for the form element
const form = document.getElementById('patientForm');
// required for generating unique patient ID
const patientId = document.getElementById('patientId');
// required for generating unique patient ID
const patientDOB = document.getElementById('patientDOB');

// AI Assisted in the code, not generated manually inputed and confirmed.
form.addEventListener('submit', function(event) {
    event.preventDefault();
    
     const patients = JSON.parse(localStorage.getItem('patients') || '[]');
   // extract date parts from DOB for unique ID generation
     const dob = patientDOB.value; // get the value of the DOB input field
     const [year, month, day] = dob.split('-'); //split DOB into year, month, and day components
     const datePart = `${day}${month}${year.slice(-2)}`;//creating datePart
     // determine sequence number for patients with the same DOB
     const sequence = patients.filter((patient) => patient.patientDOB === dob).length + 1;
     const patientIdValue = `ID${datePart}${String(sequence).padStart(2, '0')}`;
     patientId.value = patientIdValue;
     //adding newly generated patient ID to the patient object
     const patient = Object.fromEntries(new FormData(form).entries());
     patient.patientId = patientIdValue;

     patients.push(patient);
     localStorage.setItem('patients', JSON.stringify(patients));

     alert(`Please note your unique ID number: ${patientIdValue}`);
});
