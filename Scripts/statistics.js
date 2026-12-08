const patients = JSON.parse(localStorage.getItem('patients') || '[]');
const bmiCategoryCounts = {
    Underweight: 0,
    'Normal weight': 0,
    Overweight: 0,
    Obese: 0,
    'Not available': 0
};
const bmiBySex = new Map();
let female50Plus = 0;

function calculateBMI(patient) {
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

function getAge(dateOfBirth) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateOfBirth || '');
    if (!match) return null;

    const [, yearText, monthText, dayText] = match;
    const year = Number(yearText);
    const month = Number(monthText);
    const day = Number(dayText);
    const birthDate = new Date(year, month - 1, day);

    if (birthDate.getFullYear() !== year ||
        birthDate.getMonth() !== month - 1 ||
        birthDate.getDate() !== day) {
        return null;
    }

    const today = new Date();
    let age = today.getFullYear() - year;
    if (today.getMonth() < month - 1 ||
        (today.getMonth() === month - 1 && today.getDate() < day)) {
        age--;
    }

    return age;
}

function appendStatistic(list, labelText, valueText) {
    const label = document.createElement('dt');
    label.textContent = labelText;

    const value = document.createElement('dd');
    value.textContent = valueText;

    list.append(label, value);
}

patients.forEach(patient => {
    const sexKey = String(patient.patientSex || '').trim().toLowerCase() || 'unspecified';
    const sexLabel = {
        female: 'Female',
        male: 'Male',
    }[sexKey] || sexKey.charAt(0).toUpperCase() + sexKey.slice(1);

    if (!bmiBySex.has(sexKey)) {
        bmiBySex.set(sexKey, { label: sexLabel, totalBMI: 0, patientCount: 0 });
    }

    const bmi = calculateBMI(patient);
    if (bmi === null) {
        bmiCategoryCounts['Not available']++;
    } else {
        bmiCategoryCounts[getBMICategory(bmi)]++;
        const group = bmiBySex.get(sexKey);
        group.totalBMI += bmi;
        group.patientCount++;
    }

    if (sexKey === 'female' && getAge(patient.patientDOB) >= 50) {
        female50Plus++;
    }
});

document.getElementById('totalPatients').textContent = String(patients.length);
document.getElementById('female50Plus').textContent = String(female50Plus);

const averageBmiList = document.getElementById('averageBmiBySex');
if (bmiBySex.size === 0) {
    appendStatistic(averageBmiList, 'No patient records', 'No data');
} else {
    bmiBySex.forEach(group => {
        const average = group.patientCount
            ? group.totalBMI / group.patientCount
            : null;
        const result = average === null
            ? 'No valid BMI data'
            : `${average.toFixed(2)} — ${getBMICategory(average)} (n=${group.patientCount})`;
        appendStatistic(averageBmiList, group.label, result);
    });
}

const categoryList = document.getElementById('bmiCategoryCounts');
Object.entries(bmiCategoryCounts).forEach(([category, count]) => {
    appendStatistic(categoryList, category, String(count));
});