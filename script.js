function validEmail(str) {
  if (!str) return false; // empty string case

  // Regex: 
  // ^[a-zA-Z0-9._%+-]+   → username part (letters, numbers, ., _, %, +, - allowed, at least one)
  // @                   → must contain @
  // [a-zA-Z0-9.-]+      → domain name part (letters, numbers, dots, hyphens allowed)
  // \.[a-zA-Z]{2,}      → top-level domain (at least 2 letters, supports .com, .co.in, etc.)
  // $                   → end of string
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  return regex.test(str);
}

// ✅ Example Tests
console.log(validEmail('abc@example.com'));  // true
console.log(validEmail('xyz@abc.com.in'));   // true
console.log(validEmail('john.doe@com.'));    // false
console.log(validEmail('@example.com'));     // false
console.log(validEmail(''));                 // false

