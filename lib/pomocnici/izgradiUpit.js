export function izgradiUpit(sastojci = []) {
  const parametri = new URLSearchParams();

  if (sastojci.length > 0) {
    parametri.append("sastojci", sastojci.join(","));
  }

  return parametri.toString();
}
