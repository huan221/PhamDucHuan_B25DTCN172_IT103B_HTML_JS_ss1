/*
KIểu dữ liệu trong JavaScript
trong js chia thânhf 2 nhóm dữ liệu 
Nhóm I : kiểu dữ liệu nguyên thủy (primitive data type)
    - string 
    - number 
    - boolean 
    - undefined 
    - null 
    - symbol (ES6)
    - bigInt (ES11)
    - NaN (not a number)
Nhóm II : kiểu dữ liệu phức tạp (complex data type)
    - object 
        + array 
        + function 
        + date 
        + 
*/
// number 
let quantity = 5; 
let price = 5000;

// kiểu dữ liệu string
let email = "huan952007dz@gmail.com";
console.log(" kiểu dữ liệu email", typeof email);
// kiểu dữ liệu boolean, true|false
let islogin = true; 

// underfined : 1 biến khai báo không gắn giá trị 
let age;

// null : biến không có giá trị
// VÍ DỤ : khi người dùng nhập promt mà nhấn cancel giá trị sẽ là null

//NaN : not a number 
let  result = "abc" / 10; // NaN
console.log("result", result);
console.log ("kiểu dữ liệu result", typeof result);

// cách kiểm tra kiểu dữ liệu trong typeof
// cách kiểm tra kiểu dữ liệu NaN (number,isNaN())
