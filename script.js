function calculateBMI() {
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value) / 100;
  const resultBox = document.getElementById('resultBox');
  const bmiResult = document.getElementById('bmiResult');
  const bmiCategory = document.getElementById('bmiCategory');
  const arrow = document.getElementById('bmiArrow');

  if (!weight || !height) {
    alert('Please enter valid weight and height.');
    return;
  }

  const bmi = (weight / (height * height)).toFixed(1);
  bmiResult.textContent = bmi;

  let category = '';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal weight';
  else if (bmi < 30) category = 'Overweight';
  else if (bmi < 35) category = 'Obese';
  else category = 'Extremely Obese';

  bmiCategory.textContent = `Category: ${category}`;
  resultBox.classList.remove('hidden');

  let offset = 0; 
if (bmi < 18.5) offset = 30;    
else if (bmi < 25) offset = 15;   
else if (bmi < 30) offset = -5;   
else if (bmi < 35) offset = -20;   
else offset = -40;             

  arrow.style.top = `calc(50% + ${offset}%)`;
}

function resetResult() {
  document.getElementById('resultBox').classList.add('hidden');
  document.getElementById('bmiArrow').style.top = "50%"; 
}
