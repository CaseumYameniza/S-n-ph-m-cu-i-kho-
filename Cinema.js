const danhSachHienThi = document.getElementById("DanhSachPhim")


for (let i =0; i<danhSach.length;i ++){
    let child = document.createElement("a");
    child.href ="Film.html?id=" + danhSach[i].id;
    child.textContent =i+1 + ". " + danhSach[i].name;
    child.className = ("LinkPhim");
    child.classList.add(danhSach[i].type);
    danhSachHienThi.appendChild(child)
}