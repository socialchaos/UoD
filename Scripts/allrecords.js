const allRecords = document.getElementById('allRecords');
const searchInput = document.getElementById('searchRecords');
const sexFilter = document.getElementById('filterSex');
const bmiFilter = document.getElementById('filterBmi');
const sortSelect = document.getElementById('sortRecords');
const recordCount = document.getElementById('recordCount');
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

function getBMI(patient) {
    const height = Number(patient.patientHeight);
    const weight = Number(patient.patientWeight);

    if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) {
        return null;
    }

    return weight / (height / 100) ** 2;
}

function getBMICategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
}

function getSexCategory(patient) {
    const sex = String(patient.patientSex || '').trim().toLowerCase();
    if (sex === 'female' || sex === 'male') return sex;
    return sex ? 'other' : 'unspecified';
}

function compareOptionalText(first, second, direction) {
    const left = String(first || '').trim();
    const right = String(second || '').trim();

    if (!left) return right ? 1 : 0;
    if (!right) return -1;
    return left.localeCompare(right, undefined, { sensitivity: 'base' }) * direction;
}

function comparePatients(first, second, sortOrder) {
    const direction = sortOrder.endsWith('desc') ? -1 : 1;

    if (sortOrder.startsWith('name')) {
        return compareOptionalText(first.patientLast, second.patientLast, direction) ||
            compareOptionalText(first.patientFirst, second.patientFirst, direction);
    }

    if (sortOrder.startsWith('dob')) {
        return compareOptionalText(first.patientDOB, second.patientDOB, direction);
    }

    const firstBMI = getBMI(first);
    const secondBMI = getBMI(second);
    if (firstBMI === null) return secondBMI === null ? 0 : 1;
    if (secondBMI === null) return -1;
    return (firstBMI - secondBMI) * direction;
}

function matchesSearch(patient, query) {
    const searchableFields = [
        patient.patientId,
        patient.patientFirst,
        patient.patientLast,
        patient.patientDOB,
        patient.patientEmail,
        patient.patientMobile
    ];

    return searchableFields.some(value =>
        String(value || '').toLocaleLowerCase().includes(query)
    );
}

function renderPatient(patient, index) {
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
}

const patients = JSON.parse(localStorage.getItem('patients') || '[]');

function renderPatients() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const selectedSex = sexFilter.value;
    const selectedBMI = bmiFilter.value;
    const visiblePatients = patients
        .filter(patient => {
            const bmi = getBMI(patient);
            const bmiCategory = bmi === null ? 'unavailable' : getBMICategory(bmi);
            return (selectedSex === 'all' || getSexCategory(patient) === selectedSex) &&
                (selectedBMI === 'all' || bmiCategory === selectedBMI) &&
                (!query || matchesSearch(patient, query));
        })
        .sort((first, second) => comparePatients(first, second, sortSelect.value));

    recordCount.textContent = `Showing ${visiblePatients.length} of ${patients.length} patients`;
    allRecords.textContent = '';

    if (visiblePatients.length === 0) {
        allRecords.textContent = patients.length === 0
            ? 'No patient records found.'
            : 'No records match the selected search and filters.';
        return;
    }

    visiblePatients.forEach(renderPatient);
}

searchInput.addEventListener('input', renderPatients);
sexFilter.addEventListener('change', renderPatients);
bmiFilter.addEventListener('change', renderPatients);
sortSelect.addEventListener('change', renderPatients);
renderPatients();