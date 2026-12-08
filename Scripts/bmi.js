document.getElementById('patientHeight').addEventListener('input', calculateBMI);
            document.getElementById('patientWeight').addEventListener('input', calculateBMI);

            function calculateBMI() {
                const height = Number(document.getElementById('patientHeight').value);
                const weight = Number(document.getElementById('patientWeight').value);
                const bmiField = document.getElementById('patientBmi');

                if (!Number.isFinite(height) || !Number.isFinite(weight) ||
                    height <= 0 || weight <= 0) {
                    bmiField.value = "";
                    return;
                }

                const bmi = weight / (height / 100) ** 2;
                const bmiCategory = bmi < 18.5 ? "Underweight" :
                                    bmi < 25 ? "Normal weight" :
                                    bmi < 30 ? "Overweight" : "Obese";

                bmiField.value = `${bmi.toFixed(2)} (${bmiCategory})`;
            }

            calculateBMI();