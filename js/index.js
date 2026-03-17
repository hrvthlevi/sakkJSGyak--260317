import { SAKKOZOK } from "./adat.js";
import { rendezesEsemenykezelo } from "./fuggvenyek.js";
import { tablazatMegjelenit } from "./tablazatMegjelenit.js";
const ARTICLEELEM = document.querySelector("#adatok");
tablazatMegjelenit(SAKKOZOK,ARTICLEELEM);
rendezesEsemenykezelo(SAKKOZOK,ARTICLEELEM);
