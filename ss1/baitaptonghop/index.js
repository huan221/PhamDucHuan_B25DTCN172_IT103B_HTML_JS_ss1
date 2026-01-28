let bookname = prompt ("mời bạn nhập tên sách").trim().toUpperCase();
console.log ("bookname",bookname);

let bookAuthor = prompt ("mời bạn nhập tên tác giả").toUppercase()

let year = prompt ("mời bạn nhập năm xuất bản");
let bookId =bookAuthor.trim().slice (0,3) + year + "_" + Math.floor(Math.random()*1000) +1;
console.log ("bookId",bookId);


let price = prompt ("mời bạn nhập giá sách");
let quantity = prompt ("mời bạn nhập số lượng sách");

let bookYear = new Date().getFullYear()-year;
console.log("sách đã xuất bản được số năm là : ", bookYear);

let total= quantity*price;
console.log(`tổng giá trị nhập kho sách là : ${total}`);
