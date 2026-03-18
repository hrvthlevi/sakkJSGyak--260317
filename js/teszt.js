import { utesEllenorzes } from "./fuggvenyek.js";

export function utesEllenorzesTeszt() {
  const TESZTESETEK = [
    {
      lep1: "a1",
      lep2: "a1",
      vart: true,
      szoveg: "A két mező azonos",
    },
    {
      lep1: "a1",
      lep2: "b3",
      vart: false,
      szoveg: "Nincs ütés",
    },
    { lep1: "a1", lep2: "a7", vart: true, szoveg: "Oszlop azonos" },
    { lep1: "a1", lep2: "h1", vart: true, szoveg: "Sor azonos" },
    { lep1: "a1", lep2: "h8", vart: true, szoveg: "Balról jobbra átló" },
    {
      lep1: "h8",
      lep2: "a1",
      vart: true,
      szoveg: "Balról jobbra fordítva átló",
    },
  ];

  for (let i = 0; i < TESZTESETEK.length; i++) {
    let eredmeny = utesEllenorzes(TESZTESETEK[i].lep1, TESZTESETEK[i].lep2);

    console.assert(
      eredmeny === TESZTESETEK[i].vart,
      `lep1=${TESZTESETEK[i].lep1}, lep2=${TESZTESETEK[i].lep2}, elvárt=${TESZTESETEK[i].vart}, kapott=${eredmeny}`,
      TESZTESETEK[i].szoveg,
    );
  }
  console.log("Minden teszt lefutott")
}
