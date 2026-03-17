export function megjelenit(
  adat = { nev, nemzetiseg, gyozelmek_szama },
  ARTICLEELEM
) {
  let kod = `<tr>
      <td>${adat.nev}</td>
      <td>${adat.nemzetiseg}</td>
      <td>${adat.gyozelmek_szama}</td>
    </tr>`;
  ARTICLEELEM.innerHTML += kod;
}
