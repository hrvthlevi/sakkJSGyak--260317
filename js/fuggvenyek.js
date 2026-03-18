import { tablazatMegjelenit } from "./tablazatMegjelenit.js";

export function rendezesEsemenykezelo(lista, ARTICLEELEM) {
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

      tablazatMegjelenit(lista, ARTICLEELEM);
    });
  });
}

export function poziciok() {
  let lep1Elem = document.getElementById("pozicio1");
  let lep2Elem = document.getElementById("pozicio2");
  let gombElem = document.getElementById("gomb");

  gombElem.addEventListener("click", function () {
    let lep1 = lep1Elem.value;
    let lep2 = lep2Elem.value;
    console.log("A beírt pozíciók:", lep1, lep2);

    utesEllenorzes(lep1, lep2);
    let utikEgymast = utesEllenorzes(lep1, lep2);
    console.log("Ütik egymást?", utikEgymast);
  });
}

export function utesEllenorzes(lep1, lep2) {
  let o1 = lep1[0];
  let s1 = lep1[1];
  let o2 = lep2[0];
  let s2 = lep2[1];
  switch (o1) {
    case "a":
      o1 = 1;
      break;
    case "b":
      o1 = 2;
      break;
    case "c":
      o1 = 3;
      break;
    case "d":
      o1 = 4;
      break;
    case "e":
      o1 = 5;
      break;
    case "f":
      o1 = 6;
      break;
    case "g":
      o1 = 7;
      break;
    case "h":
      o1 = 8;
      break;
  }

  switch (o2) {
    case "a":
      o2 = 1;
      break;
    case "b":
      o2 = 2;
      break;
    case "c":
      o2 = 3;
      break;
    case "d":
      o2 = 4;
      break;
    case "e":
      o2 = 5;
      break;
    case "f":
      o2 = 6;
      break;
    case "g":
      o2 = 7;
      break;
    case "h":
      o2 = 8;
      break;
  }

  if (o1 === o2) {
    return true;
  } else if (s1 === s2) {
    return true;
  } else if (Math.abs(o1 - o2) === Math.abs(s1 - s2)) {
    return true;
  } else {
    return false;
  }
}
