// Number to text conversion arrays
const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const thousands = ['', 'thousand', 'million', 'billion', 'trillion'];

function numberToText(num) {
    if (num === '0' || num === 0) return 'zero';
    
    const number = parseInt(num);
    if (isNaN(number)) return 'Invalid number';
    
    if (number < 0) return 'negative ' + numberToText(Math.abs(number));
    
    if (number >= 1000000000000000) return 'Number too large';
    
    return convertToText(number).trim();
}

function convertToText(num) {
    if (num === 0) return '';
    
    let result = '';
    let thousandIndex = 0;
    
    while (num > 0) {
        const chunk = num % 1000;
        if (chunk !== 0) {
            const chunkText = convertChunk(chunk);
            const thousandText = thousands[thousandIndex];
            result = chunkText + (thousandText ? ' ' + thousandText : '') + (result ? ' ' + result : '');
        }
        num = Math.floor(num / 1000);
        thousandIndex++;
    }
    
    return result;
}

function convertChunk(num) {
    let result = '';
    
    const hundreds = Math.floor(num / 100);
    if (hundreds > 0) {
        result += ones[hundreds] + ' hundred';
    }
    
    const remainder = num % 100;
    if (remainder > 0) {
        if (result) result += ' ';
        
        if (remainder < 10) {
            result += ones[remainder];
        } else if (remainder < 20) {
            result += teens[remainder - 10];
        } else {
            const tensDigit = Math.floor(remainder / 10);
            const onesDigit = remainder % 10;
            result += tens[tensDigit];
            if (onesDigit > 0) {
                result += '-' + ones[onesDigit];
            }
        }
    }
    
    return result;
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('numberForm');
    const numberInput = document.getElementById('numberInput');
    const result = document.getElementById('result');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const number = numberInput.value.trim();
        
        if (number === '') {
            result.textContent = 'Please enter a number';
            result.className = 'error';
            return;
        }
        
        const textResult = numberToText(number);
        result.textContent = textResult;
        result.className = textResult === 'Invalid number' ? 'error' : 'success';
    });
    
    numberInput.addEventListener('input', function() {
        result.textContent = '';
        result.className = '';
    });
});