// Multi-Calculator Website JavaScript

// Tab Switching
document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const calculatorSections = document.querySelectorAll('.calculator-section');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;

            // Remove active class from all tabs and sections
            tabBtns.forEach(b => b.classList.remove('active'));
            calculatorSections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked tab and corresponding section
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
});

// ===== BASIC CALCULATOR =====
let displayValue = '0';

function appendToDisplay(value) {
    if (displayValue === '0' && value !== '.') {
        displayValue = value;
    } else {
        displayValue += value;
    }
    updateDisplay();
}

function updateDisplay() {
    document.getElementById('basic-display').textContent = displayValue;
}

function clearDisplay() {
    displayValue = '0';
    updateDisplay();
}

function deleteLastChar() {
    displayValue = displayValue.slice(0, -1) || '0';
    updateDisplay();
}

function calculate() {
    try {
        // Replace × with * for evaluation
        const expression = displayValue.replace(/×/g, '*');
        const result = eval(expression);
        displayValue = result.toString();
        updateDisplay();
    } catch (error) {
        displayValue = 'Error';
        updateDisplay();
        setTimeout(() => {
            displayValue = '0';
            updateDisplay();
        }, 1500);
    }
}

// ===== AGE CALCULATOR =====
function calculateAge() {
    const birthdateInput = document.getElementById('birthdate').value;

    if (!birthdateInput) {
        alert('Please select your date of birth');
        return;
    }

    const birthdate = new Date(birthdateInput);
    const today = new Date();

    if (birthdate > today) {
        alert('Birthdate cannot be in the future');
        return;
    }

    let years = today.getFullYear() - birthdate.getFullYear();
    let months = today.getMonth() - birthdate.getMonth();
    let days = today.getDate() - birthdate.getDate();

    // Adjust for negative days
    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }

    // Calculate total days
    const oneDay = 24 * 60 * 60 * 1000;
    const totalDays = Math.floor((today - birthdate) / oneDay);

    // Calculate next birthday
    let nextBirthday = new Date(today.getFullYear(), birthdate.getMonth(), birthdate.getDate());
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const daysUntilBirthday = Math.ceil((nextBirthday - today) / oneDay);

    // Display results
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
    document.getElementById('total-days').textContent = totalDays.toLocaleString();
    document.getElementById('next-birthday').textContent = `${daysUntilBirthday} days`;

    document.getElementById('age-result').style.display = 'block';
    document.getElementById('age-additional').style.display = 'block';
}

// ===== BMI CALCULATOR =====
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    if (!weight || !height || weight <= 0 || height <= 0) {
        alert('Please enter valid weight and height');
        return;
    }

    // Convert height from cm to meters
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const bmiRounded = bmi.toFixed(1);

    // Determine category
    let category = '';
    let categoryColor = '';
    let indicatorPosition = 0;

    if (bmi < 18.5) {
        category = 'Underweight';
        categoryColor = '#3b82f6';
        indicatorPosition = (bmi / 18.5) * 25;
    } else if (bmi < 25) {
        category = 'Normal weight';
        categoryColor = '#10b981';
        indicatorPosition = 25 + ((bmi - 18.5) / (25 - 18.5)) * 25;
    } else if (bmi < 30) {
        category = 'Overweight';
        categoryColor = '#f59e0b';
        indicatorPosition = 50 + ((bmi - 25) / (30 - 25)) * 25;
    } else {
        category = 'Obese';
        categoryColor = '#ef4444';
        indicatorPosition = 75 + Math.min(((bmi - 30) / 10) * 25, 25);
    }

    // Display results
    document.getElementById('bmi-value').textContent = bmiRounded;

    const categoryElement = document.getElementById('bmi-category');
    categoryElement.textContent = category;
    categoryElement.style.backgroundColor = categoryColor + '20';
    categoryElement.style.color = categoryColor;

    const indicator = document.getElementById('bmi-indicator');
    indicator.style.left = `${Math.min(indicatorPosition, 95)}%`;

    document.getElementById('bmi-result').style.display = 'block';
}

// ===== PERCENTAGE CALCULATOR =====
function calculatePercentage() {
    const percent = parseFloat(document.getElementById('percent-value').value);
    const total = parseFloat(document.getElementById('percent-total').value);

    if (isNaN(percent) || isNaN(total)) {
        alert('Please enter valid numbers');
        return;
    }

    const result = (percent / 100) * total;
    document.getElementById('percentage-answer').textContent = result.toFixed(2);
    document.getElementById('percentage-result').style.display = 'block';
}

function calculatePercentOf() {
    const part = parseFloat(document.getElementById('part-value').value);
    const whole = parseFloat(document.getElementById('whole-value').value);

    if (isNaN(part) || isNaN(whole) || whole === 0) {
        alert('Please enter valid numbers');
        return;
    }

    const result = (part / whole) * 100;
    document.getElementById('percent-of-answer').textContent = result.toFixed(2) + '%';
    document.getElementById('percent-of-result').style.display = 'block';
}

// ===== DISCOUNT CALCULATOR =====
function calculateDiscount() {
    const originalPrice = parseFloat(document.getElementById('original-price').value);
    const discountPercent = parseFloat(document.getElementById('discount-percent').value);

    if (isNaN(originalPrice) || isNaN(discountPercent) || originalPrice <= 0 || discountPercent < 0) {
        alert('Please enter valid values');
        return;
    }

    const discountAmount = (discountPercent / 100) * originalPrice;
    const finalPrice = originalPrice - discountAmount;

    document.getElementById('original-display').textContent = '$' + originalPrice.toFixed(2);
    document.getElementById('discount-amount').textContent = '-$' + discountAmount.toFixed(2);
    document.getElementById('final-price').textContent = '$' + finalPrice.toFixed(2);
    document.getElementById('savings-display').textContent = '$' + discountAmount.toFixed(2);

    document.getElementById('discount-result').style.display = 'block';
}
