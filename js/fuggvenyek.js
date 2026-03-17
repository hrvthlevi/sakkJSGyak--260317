import { tablazatMegjelenit } from "./tablazatMegjelenit.js";


export function rendezesEsemenykezelo(lista,ARTICLEELEM) {
  const fejlecek = document.querySelectorAll("th");
  let irany = 1;
  fejlecek.forEach((fejlec) => {
    fejlec.addEventListener("click", function () {
      const oszlop = fejlec.id;
      irany *= -1;
      lista.sort(function (a, b) {
        let eredmeny = 0;
        
        if (oszlop === "rendez_nev") {
          eredmeny = a.nev.localeCompare(b.nev);
        } else if (oszlop === "rendez_nemzet") {
          eredmeny = a.nemzetiseg.localeCompare(b.nemzetiseg);
        } else if (oszlop === "rendez_gyozelem") {
          eredmeny = a.gyozelmek_szama - b.gyozelmek_szama;
        }
        
        return eredmeny * irany;
      });

     
      tablazatMegjelenit(lista,ARTICLEELEM); 
    });
  });
}

