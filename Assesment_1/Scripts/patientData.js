const patientId = document.getElementById('patientId').value;
const patientFirstName = document.getElementById('patientFirstName').value;
const patientLastName = document.getElementById('patientLastName').value;
const patientDateOfBirth = document.getElementById('patientDateOfBirth').value;
const patientHeight = document.getElementById('patientHeight').value;
const patientWeight = document.getElementById('patientWeight').value;
const patientSex = document.getElementById('patientSex').value;
const patientMobile = document.getElementById('patientMobile').value;
const patientEmail = document.getElementById('patientEmail').value;
const patientHistory = document.getElementById('patientHistory').value;
const patientBmi = document.getElementById('patientBmi').value;
const patientBmiCat = document.getElementById('patientBmiCat').value;

document.getElementById('patientForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const patient = {
    firstName: document.getElementById('patientFirstName').value
  };

  console.log(patient);
  localStorage.setItem('patientData', JSON.stringify(patient));
});