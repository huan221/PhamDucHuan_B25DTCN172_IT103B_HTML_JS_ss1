/*
INPUT : dữ liệu đầu vào từ người dùng
+ prompt: dữu liệu người dùng nhập vào 
+ giá trị khi người dùng nhập có giá trị là string 
+ nếu không nhập gì , nhấn cancel giá trị là null


OUTPUT: dữ liệu đầu ra hiển thị cho người dùng 
 1. alert() : hộp thoại thông báo cho người dùng  
 2. console.log() : in dữ liệu ra bảng điều khiển (console)
 3. document.write() : in dữ liệu trực tiếp ra trang web (html)
 4. comfirm (): hộp thoại xác nhận (ok | cancel)
*/
let fullname = prompt ("mời bạn nhập họ và tên");
console.log("họ và tên bạn vừa nhập là :", fullname);
alert ("chào mừng bạn " + fullname + " đến với khóa học javascript");
document.write ("cố gắng học lập trình javascript nhé " + fullname);

let result= confirm ("bạn đã đủ 18 tuổi chưa?");
console.log("kết quả bạn đã đủ 18 tuổi chưa?", result);