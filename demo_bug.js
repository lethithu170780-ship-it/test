function loginUser(username, password) {
  // Lỗi 1: Hardcode mật khẩu và lỗ hổng SQL Injection
  const query = "SELECT * FROM users WHERE user = '" + username + "' AND pass = '123456'";

  // Lỗi 2: Vòng lặp vô tận làm treo trình duyệt
  let i = 0;
  while (i < 10) {
    console.log("Đang xử lý...");
  }

  // Lỗi 3: Hàm tính toán thiếu kiểm tra chia cho 0 
  return 100 / 0;
}
