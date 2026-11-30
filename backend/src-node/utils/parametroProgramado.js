const programaChamarra = {
  areas: ['carnicos', 'ffvv', 'f.f.v.v.', 'ph'],
  inicio: '2026-11-30',
  intervaloDias: 14,
};

export function programaParametro(parametro) {
  return parametro.categoria === 'uniforme' && parametro.texto === 'Chamarra de fríos limpia'
    ? programaChamarra
    : null;
}

export function parametroProgramadoAplica(programa, areaNormalizada, fecha) {
  const fechaISO = fecha instanceof Date ? fecha.toISOString().slice(0, 10) : fecha;
  const dias = (Date.parse(fechaISO) - Date.parse(programa.inicio)) / 86_400_000;
  return programa.areas.includes(areaNormalizada) && dias >= 0 && dias % programa.intervaloDias === 0;
}
