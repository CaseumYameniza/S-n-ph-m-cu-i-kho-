const danhSachHienThi = document.getElementById("DanhSachPhim")

let a = 0;
for (let i =0; i<danhSach.length;i ++){
    let child = document.createElement("a");
    child.href ="Film.html?id=" + danhSach[i].id;
    child.textContent =i+1 + ". " + danhSach[i].name;
    child.className = ("LinkPhim");
    if (a==0){
        a += 1;
        child.style.color = "lightgreen"
    } else if(a==1) {
        a+=1;
        child.style.color = "rgb(245,208,91)"
    } else if(a==2) {
        a+=1;
        child.style.color = "red"
    } else {
        a-=3;
        child.style.color = "white"
    }
    child.classList.add(danhSach[i].type);
    danhSachHienThi.appendChild(child)
}