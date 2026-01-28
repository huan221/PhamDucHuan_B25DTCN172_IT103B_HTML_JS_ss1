/** 
 * biến là gì? dùng để lưu trữ dữ  liệu 
 * 3 cách khai báo biến  
 * js 1995 
 * 1 . var
 * có thể khai báo lại 
 * có thể gắn  lại giá trị 
 * phạm vi truy cập fanction 
 * có hosting truy cập đươc 
 * 2 . let sinh ra bản ES6 (2015)
 * không thể khai báo lại 
 * có thể gắn lại giá trị 
 * phạm vi block scope {} 
 * có hosting nhưng không truy cập được 
 * 3 . const sinh ra bản ES6 (2015) 
 * không thể khai báo lại 
 * không thể gắn lại giá trị 
 * phạm vi block scope {}
 * có hosting nhưng không truy cập được 
 * 
 * Quy tắc đặt tên biến : 
 * 
 * không bắt đầu bằng số , ký tự đặc biệt trừ _ và $
 * tránh đặt trùng từ khóa đặc biệt (let, var , if , ... ) 
 * theo quy tắc camelCase
 * phân biệt hoa thường
 * 
*/
var fullname = "phạm đức huân"; 
var fullname = "nguyễn văn a";
fullname = "trần thị b";
let a=8; 
{ 
    a = 5;
    {
        {
            a=100
        }
    }
}
console.log("giá trị a", a);
console.log("duy hoàng", fullname);