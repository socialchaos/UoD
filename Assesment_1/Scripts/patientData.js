const form = document.getElementById('patientForm');
const saveMessage = document.getElementById('saveMessage');

const getPatientData = () => ({
  patientId: document.getElementById('patientId').value,
  patientFirstName: document.getElementById('patientFirstName').value,
  patientLastName: document.getElementById('patientLastName').value,
  patientDateOfBirth: document.getElementById('patientDateOfBirth').value,
  patientHeight: document.getElementById('patientHeight').value,
  patientWeight: document.getElementById('patientWeight').value,
  patientSex: document.getElementById('patientSex').value,
  patientMobile: document.getElementById('patientMobile').value,
  patientEmail: document.getElementById('patientEmail').value,
  patientHistory: document.getElementById('patientHistory').value,
  patientBmi: document.getElementById('patientBmi').value,
  patientBmiCat: document.getElementById('patientBmiCat').value,
});

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const patient = getPatientData();

    try {
      const response = await fetch('http://localhost:3000/patients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(patient)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to save patient');
      }

      if (saveMessage) {
        saveMessage.textContent = 'Patient saved successfully!';
      }

      form.reset();
      console.log('Saved patient:', result);
    } catch (error) {
      if (saveMessage) {
        saveMessage.textContent = error.message;
      }
      console.error('Save error:', error);
    }
  });
}