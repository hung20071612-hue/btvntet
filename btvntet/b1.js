let number = +prompt("Nhập vào một số:");

if (Number.isInteger(number)) {
    if (number % 2 === 0) {
        alert("Đây là số chẵn");
    } else {
        alert("Đây là số lẻ");
    }
} else {
    alert("Vui lòng nhập một số nguyên hợp lệ");
}