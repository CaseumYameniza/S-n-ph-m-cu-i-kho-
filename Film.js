  const id =Number( new URLSearchParams(location.search).get("id"));
  const p = danhSach.find(phim => phim.id === id)
if(p){
     document.getElementById("khung-phim").src =
      "https://www.youtube-nocookie.com/embed/" + p.src + "?rel=0";
}