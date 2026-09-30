//this script is used only by enter.html
const patientIdField = document.getElementById("patientId");
const patientFirstNameField = document.getElementById("patientFirstName");
const patientLastNameField = document.getElementById("patientLastName");
const patientDateOfBirthField = document.getElementById("patientDateOfBirth");
const patientHeightField = document.getElementById("patientHeight");
const patientWeightField = document.getElementById("patientWeight");
const patientSexField = document.getElementById("patientSex");
const patientMobileField = document.getElementById("patientMobile");
const patientEmailField = document.getElementById("patientEmail");
const patientHistoryField = document.getElementById("patientHistory");

   //   AI Helped with Patient ID Generation
if (patientIdField) {
	const storedNumber = Number.parseInt(
		localStorage.getItem("PatientNumber") || "0",
		10
	);


	const nextNumber = Number.isNaN(storedNumber) ? 1 : storedNumber + 1;

	patientIdField.value = `FH${String(nextNumber).padStart(3, "0")}`;
	localStorage.setItem("PatientNumber", String(nextNumber));

    console.log(`Patient Number${patientIdField.value}`);
    console.log(`First Name: ${patientFirstNameField.value}`);
    console.log(`Last Name: ${patientLastNameField.value}`);
    console.log(`Date of Birth: ${patientDateOfBirthField.value}`);
    console.log(`Height: ${patientHeightField.value}`);
    console.log(`Weight: ${patientWeightField.value}`);
    console.log(`Sex: ${patientSexField.value}`);
    console.log(`Mobile: ${patientMobileField.value}`);
    console.log(`Email: ${patientEmailField.value}`);
    console.log(`History: ${patientHistoryField.value}`);
    
}
