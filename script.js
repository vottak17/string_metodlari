// let soz = "   Hello cs2    ";
// let kesim = soz.trim();
// console.log(kesim);

// let a = "jEJFJSKLJKJKLJELJL";
// let b = a.length;
// console.log(b);

// let a = "Salom";
// let b = "KS2";
// let c = a.concat("", "hello");
// console.log(c);

// let a = "dilshod";
// let b = a.toUpperCase();
// console.log(b);

// let a = "DILSHOD";
// let b = a.toLowerCase();
// console.log(b);

let a = prompt("Ismingizni Kiriting");
let b = prompt("Bironta harf kiriting");
if (a.includes(b)) {
  alert(`${a} ismining ichida ${b} xarifi mavjud`);
} else {
  alert(`${a} ismining ichida ${b} xarifi mavjud emas`);
}

// // Запрашиваем имя пользователя
// let name = prompt("Введите ваше имя:");

// // Запрашиваем букву
// let letter = prompt("Введите букву:");

// // Преобразуем букву и имя к одному регистру, чтобы проверка была нечувствительной к регистру
// let lowerName = name.toLowerCase();
// let lowerLetter = letter.toLowerCase();

// // Проверяем, есть ли буква в имени
// if (lowerName.includes(lowerLetter)) {
//   alert("Эта буква имеется в вашем имени");
// } else {
//   alert("Такой буквы не имеется в имени");
// }
