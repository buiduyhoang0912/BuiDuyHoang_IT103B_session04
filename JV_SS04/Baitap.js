let solan = 0
let dangnhap = false
while (solan < 3) {
    let username = prompt("Mời bạn nhập tài khoản:")
    let password = prompt("Mời bạn nhập mật khẩu:")

    if (username === "admin" && password === "12345") {
        alert("Đăng nhập thành công!")
        dangnhap = true
        break
    } else if (username === "admin") {
        solan++
        alert(`Sai mật khẩu! Bạn còn ${3 - solan} lần thử.`)
    } else if (password === "12345") {
        solan++
        alert(`Sai tài khoản! Bạn còn ${3 - solan} lần thử.`)
    } else {
        solan++
        alert(`Sai cả tài khoản và mật khẩu! Bạn còn ${3 - solan} lần thử.`)
    }
}
if (!dangnhap) {
    alert("Tài khoản đã bị khóa do nhập sai quá 3 lần!")
} else {
    let running = true

    while (running) {
        let choice = +prompt(`
--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN ---
1. Phân loại mã số sách (Chẵn / Lẻ)
2. Thiết kế sơ đồ kho sách (Dạng lưới)
3. Dự toán phí bảo trì sách theo năm
4. Tìm mã số sách may mắn
5. Thoát
Vui lòng nhập lựa chọn (1-5):
        `)
        switch (choice) {
            case 1:
                let tong = 0
                let chan = 0
                let le = 0
                alert("Nhập mã số sách (Nhập 0 để dừng)")
                while (true) {
                    let card = +prompt("Nhập mã số sách:")
                    if (card !== parseInt(card)) {
                        alert("Vui lòng nhập số nguyên!")
                        continue
                    }
                    if (card === 0) break

                    tong++
                    if (card % 2 === 0) chan++
                    else le++
                }
                console.log(`--- KẾT QUẢ PHÂN LOẠI ---
Tổng số mã sách: ${tong}
Số mã chẵn (Sách khoa học): ${chan}
Số mã lẻ (Sách nghệ thuật): ${le}`)
                break
            case 2:
                let rows = +prompt("Nhập số hàng:")
                let cols = +prompt("Nhập số cột:")

                if (rows <= 0 || cols <= 0 || rows !== parseInt(rows) || cols !== parseInt(cols)) {
                    alert("Hàng và cột phải là số nguyên dương!")
                    break
                }
                let grid = ""
                for (let i = 1; i <= rows; i++) {
                    for (let j = 1; j <= cols; j++) {
                        if (i === j)
                            grid += `[${i}-${j}] (Kệ ưu tiên)\t`
                        else
                            grid += `[${i}-${j}]\t`
                    }
                    grid += "\n"
                }
                console.log(grid)
                alert("Đã in sơ đồ kho sách ra Console (F12).")
                break
            case 3:
                let soSach = +prompt("Nhập số lượng sách hiện có:")
                while (soSach <= 0 || soSach !== parseInt(soSach)) {
                    soSach = +prompt("Vui lòng nhập số nguyên dương:")
                }
                let phi1Sach = +prompt("Nhập phí bảo trì 1 cuốn:")
                while (phi1Sach <= 0 || phi1Sach !== parseInt(phi1Sach)) {
                    phi1Sach = +prompt("Vui lòng nhập số nguyên dương:")
                }
                let soNam = +prompt("Nhập số năm dự toán:")
                while (soNam <= 0 || soNam !== parseInt(soNam)) {
                    soNam = +prompt("Vui lòng nhập số nguyên dương:")
                }
                let phi = phi1Sach
                let bang = "BẢNG DỰ TOÁN PHÍ BẢO TRÌ\n"
                for (let i = 1; i <= soNam; i++) {
                    let tongPhi = soSach * phi
                    bang += `Năm ${i}: Phí 1 cuốn = ${phi.toFixed(0)}đ | Tổng = ${tongPhi.toFixed(0)}đ\n`
                    phi *= 1.1
                }
                console.log(bang)
                alert("Đã in bảng dự toán ra Console.")
                break
            case 4:
                let N = +prompt("Nhập số N:")
                while (N <= 0 || N !== parseInt(N)) {
                    N = +prompt("Vui lòng nhập số nguyên dương:")
                }
                let count = 0
                let ds = "Danh sách mã sách may mắn:\n"

                for (let i = 1; i <= N; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        ds += i + " "
                        count++
                    }
                }
                ds += `\nTổng số mã may mắn: ${count}`
                console.log(ds)
                alert(`Tìm thấy ${count} mã may mắn. Xem Console.`)
                break
            case 5:
                alert("Hệ thống đang đăng xuất...")
                running = false
                break
            default:
                alert("Vui lòng chọn đúng từ 1 đến 5!")
        }
    }
}
