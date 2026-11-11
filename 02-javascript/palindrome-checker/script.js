const textInput = document.getElementById('text-input');
const checkBtn = document.getElementById('check-btn');
const resultDiv = document.getElementById('result');

checkBtn.addEventListener('click', () => {
  const rawInput = textInput.value;

  if (rawInput === '') {
    alert('Please input a value');
    return;
  }

  const cleanedText = rawInput.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  
  // Inverte a string limpa
  const reversedText = cleanedText.split('').reverse().join('');

  // Verifica se é palíndromo
  const isPalindrome = cleanedText === reversedText;

  if (isPalindrome) {
    resultDiv.textContent = `${rawInput} is a palindrome.`;
  } else {
    resultDiv.textContent = `${rawInput} is not a palindrome.`;
  }

  resultDiv.classList.remove('hidden');
});