// while (true) {
//   const num = Math.round(Math.random() * 23) + 44;
//   const check = prompt("Sen shu sonni o`yladingmi?: " + num);

//   if (check === "yes") {
//     console.log(num);

//     break;
//   }
// }

// let word = prompt("So‘z kiriting:");
// let letter = 0;

// while (letter < word.length) {
//   console.log(word[letter]);
//   letter++;
// }

// let number = prompt("Xohlagan soningizni kiriting:");

// let birliklar = [
//   "",
//   "bir",
//   "ikki",
//   "uch",
//   "to`rt",
//   "besh",
//   "olti",
//   "yetti",
//   "sakkiz",
//   "to`qqiz",
// ];
// let onlar = [
//   "",
//   "o`n",
//   "yigirma",
//   "o`ttiz",
//   "qirq",
//   "ellik",
//   "oltmish",
//   "yetmish",
//   "sakson",
//   "to`qson",
// ];

// let yuzlik = Math.trunc(number / 100);
// let onlik = Math.trunc((number % 100) / 10);
// let birlik = number % 10;

// let result = "";

// if (number >= 0 && number <= 999) {
//   if (yuzlik > 0) {
//     result += birliklar[yuzlik] + " yuz ";
//   }
//   if (onlik > 0) result += onlar[onlik];
//   if (birlik > 0) result += birliklar[birlik] + "";
//   else if (number === "0") {
//     console.log("nol");
//   }
//   console.log(result);
// } else {
//   console.log("XATOLIK!");
// }
