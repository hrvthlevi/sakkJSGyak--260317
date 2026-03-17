import { megjelenit } from "./megjelenit.js";

export function tablazatMegjelenit(SAKKOZOK,ARTICLEELEM) {
  ARTICLEELEM.innerHTML="";
  SAKKOZOK.forEach(function(adat){
    megjelenit(adat,ARTICLEELEM)
  });
}
