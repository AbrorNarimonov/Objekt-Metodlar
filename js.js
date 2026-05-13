//!    OBYEKT METODLARI

//1. Built-in (ichki/o'rnatilgan metodlar)

// let student = {
//   ismi: "Abror",
//   familiyasi: "Narimonov",
//   yoshi: 16,
// };

// let kalitlar = Object.keys(student); // kalitlarni arrayga joylaydi


// kalitlar.forEach((kalit) => {
//   console.log(student[kalit]); // student obyektining kalitlari orqali qiymatlarni chiqaradi
// })


//2. values (qiymatlar)



// let student ={
//   ismi: "Abror",
//   familiyasi: "Narimonov",
//   yoshi: 16,
// }

// let qiymat = Object.values(student);
// console.log(qiymat);




//3. entries (kalit-qiymat)

// let student ={
//   ismi: "Abror",
//   familiyasi: "Narimonov",
//   yoshi: 16,
// }

// let kalit_va_qiymat = Object.entries(student);
// console.log(kalit_va_qiymat);





//4. create (obyekt yaratish)


let umumiy = {
    markaz: "IT Park",
    ingliz_ustoz: "Adolatjon Abdullayeva",
}


let sobirjon = Object.create(umumiy,{
  ismi: {
    value: "Sobirjon",
    writable: true,
    configurable: true
  },
  yoshi: {
    value: 17,
    writable: true,
    configurable: true
  }
})

console.log(sobirjon);














