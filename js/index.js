import { SAKKOZOK } from "./adat.js";
import { poziciok, rendezesEsemenykezelo } from "./fuggvenyek.js";
import { tablazatMegjelenit } from "./tablazatMegjelenit.js";
import { utesEllenorzesTeszt } from "./teszt.js";
const ARTICLEELEM = document.querySelector("#adatok");
tablazatMegjelenit(SAKKOZOK,ARTICLEELEM);
rendezesEsemenykezelo(SAKKOZOK,ARTICLEELEM);
poziciok();
utesEllenorzesTeszt();