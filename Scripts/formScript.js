//constant for the form element
const form = document.getElementById('patientForm');

// required for generating unique patient ID
const patientId = document.getElementById('patientId');

// required for generating unique patient ID
const patientDOB = document.getElementById('patientDOB');

// setting the min and max values for the DOB input field based on age limits
const today = new Date();
const oldestDOB = new Date(today);
oldestDOB.setFullYear(today.getFullYear() - 120);
const toDateInputValue = date =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
patientDOB.min = toDateInputValue(oldestDOB);
patientDOB.max = toDateInputValue(today);

// AI Assisted in the code, not generated manually inputed and confirmed.
form.addEventListener('submit', function(event) {
    event.preventDefault();
    
     const patients = JSON.parse(localStorage.getItem('patients') || '[]');
   // extract date parts from DOB for unique ID generation
     const dob = patientDOB.value; // get the value of the DOB input field
     const [year, month, day] = dob.split('-'); //split DOB into year, month, and day components
     const datePart = `${day}${month}${year.slice(-2)}`;//creating datePart
     // determine sequence number for patients with the same DOB
     let sequence = patients.filter((patient) => patient.patientDOB === dob).length + 1;
     let patientIdValue = `ID${datePart}${String(sequence).padStart(2, '0')}`;
     while (patients.some((patient) => patient && typeof patient.patientId === 'string' &&
         patient.patientId.toUpperCase() === patientIdValue)) {
         sequence++;
         patientIdValue = `ID${datePart}${String(sequence).padStart(2, '0')}`;
     }
     patientId.value = patientIdValue;
     //adding newly generated patient ID to the patient object
     const patient = Object.fromEntries(new FormData(form).entries());
     patient.patientId = patientIdValue;

     patients.push(patient);
     localStorage.setItem('patients', JSON.stringify(patients));

     alert(`Please note your unique ID number: ${patientIdValue}`);
     form.reset();
     
});
