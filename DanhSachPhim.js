const alphabet = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","0","1","2",'3',"4","5",'6','7','8','9','-','_'];
const lastAlphabet = ['A','E','I','M','Q','U','Y','c','g','k','o','s','w','0','4','8'];

let idArray = []
for(let i=0;i<10;i++){
    let n = Math.floor(Math.random() * 64);
    idArray.push(alphabet[n])
}
let m = Math.floor(Math.random() * 16);
idArray.push(lastAlphabet[m])
let id123 = "";
for (let i = 0;i<11;i++){
    id123 += idArray[i]
};

const danhSach =[
    {id:1, src:"rRcSULCJcAI", name:"Wemmboo-The second Underworld Exploration", type: "UnstableSMP"},
    {id:2, src:"8yZTubS9A5o", name:"Xeranthemum-Geometry Dash", type: "GeometryDash"},
    {id:3, src:"21-B7Vla1BU", name:"Em gái mưa - Secret meme", type: "OurSecrets"},
    {id:4, src:id123, name:"Video ngẫu nhiên với xác suất tồn tại là 1/10000000000", type: "None"},
]