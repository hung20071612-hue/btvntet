let age = +prompt("Nhập vào số tuổi của bạn:");

if (!Number.isNaN(age) && age > 0) {
    if (age >= 18) {
        alert("Bạn đủ tuổi để tham gia.");
    } else {
        alert("Bạn chưa đủ tuổi để tham gia.");
    }
} else {
    alert("Vui lòng nhập tuổi hợp lệ.");
}