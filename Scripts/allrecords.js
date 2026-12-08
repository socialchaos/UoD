const allRecords = document.getElementById('allRecords');
const patientFieldLabels = {
    patientId: 'Patient ID',
    patientFirst: 'First Name',
    patientLast: 'Surname',
    patientDOB: 'Date of Birth',
    patientSex: 'Gender',
    patientHeight: 'Height (cm)',
    patientWeight: 'Weight (kg)',
    patientBmi: 'BMI',
    patientMobile: 'Mobile Number',
    patientEmail: 'Email',
    patientHistory: 'Medical History'
};

function displayValue(value) {
    if (value === null || value === undefined || value === '') {
        return 'Not provided';
    }

    return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

function displayLabel(key) {
    return patientFieldLabels[key] ||
        key.replace(/([A-Z])/g, ' $1').replace(/^./, character => character.toUpperCase());
}

const patients = JSON.parse(localStorage.getItem('patients') || '[]');

if (patients.length === 0) {
    allRecords.textContent = 'No patient records found.';
} else {
    patients.forEach((patient, index) => {
        const record = document.createElement('article');
        record.className = 'patient-record';

        const heading = document.createElement('h3');
        heading.textContent = patient.patientId
            ? `Patient ${patient.patientId}`
            : `Patient record ${index + 1}`;
        record.appendChild(heading);

        const fields = document.createElement('dl');
        Object.entries(patient).forEach(([key, value]) => {
            const label = document.createElement('dt');
            label.textContent = displayLabel(key);

            const detail = document.createElement('dd');
            detail.textContent = displayValue(value);

            fields.append(label, detail);
        });

        record.appendChild(fields);
        allRecords.appendChild(record);
    });
}