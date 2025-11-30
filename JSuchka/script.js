// let num = prompt("Введите число больше 1")
// if (num <= 1) alert("Не Простое");
// if (num <= 3) alert("Простое");
// if (num % 2 == 0 || num % 3 == 0) alert("Не Простое");

// for (let i = 5; i * i <=num; i += 6) {
//     if (num % i == 0 || num % (i + 2) == 0) {
//         alert("Не Простое")
//     }
//     alert("Простое")
// }

// let num = parseFloat(prompt("Введите число"));
// console.log(`Таблица умножения для ${num}:`);
//     for (let i = 1; i <= 10; i++) {
//         console.log(`${num} × ${i} = ${num * i}`);
//     }

let dividend = prompt('Введите число 1')
let devisor = prompt('Введите число 2')
const quotient = dividend / devisor;
    const remainder = dividend - (Math.floor(quotient) * devisor);
    alert("Остаток от деления: " + remainder);