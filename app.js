document.getElementById("btnTinh").onclick = function () {

    // Lấy dữ liệu
    var canNang = Number(document.getElementById("canNang").value);
    var chieuCao = Number(document.getElementById("chieuCao").value);
    // Kiểm tra hợp lệ
    if (isNaN(canNang) || isNaN(chieuCao) || canNang <= 0 || chieuCao <= 0) {
        document.getElementById("result").innerHTML = "Vui lòng nhập số hợp lệ!";
        return;
    }
    // Tính BMI
    var bmi = canNang / (chieuCao * chieuCao);

    var phanLoai = "";
    // Phân loại
    if (bmi < 18.5) {
        phanLoai = "Gầy";
    } else if (bmi < 25) {
        phanLoai = "Bình thường";
    } else if (bmi < 30) {
        phanLoai = "Thừa cân";
    } else {
        phanLoai = "Béo phì";
    }
    document.getElementById("result").innerHTML =
        "BMI: " + bmi.toFixed(2) + " - " + phanLoai;
};