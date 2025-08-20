import { useState } from "react";

const useDiscountCalculator = () => {
  const [precio1, setPrecio1] = useState("");
  const [precio2, setPrecio2] = useState("");
  const [precio3, setPrecio3] = useState("");
  const [precio4, setPrecio4] = useState("");
  const [precio5, setPrecio5] = useState("");

  const [subtotal, setSubtotal] = useState("");
  const [porcentaje, setPorcentaje] = useState(0);
  const [descuento, setDescuento] = useState("");
  const [total, setTotal] = useState("");
  const [mensaje, setMensaje] = useState("");

  const esNumeroValido = (v) => {
    if (v === "") return false;
    const n = Number(v);
    return Number.isFinite(n) && n >= 0;
  };

  const obtenerPorcentaje = (sub) => {
    if (sub >= 13000) return 40;
    if (sub >= 9000)  return 30;
    if (sub >= 5000)  return 20;
    if (sub >= 1000)  return 10;
    return 0;
  };

  const fmt = (n) => Number(n).toFixed(2);

  const Calcular = () => {
    const campos = [precio1, precio2, precio3, precio4, precio5];
    for (let i = 0; i < campos.length; i++) {
      if (!esNumeroValido(campos[i])) {
        setMensaje(`⚠️ Revisa el Producto ${i + 1}: debe ser número ≥ 0.`);
        return;
      }
    }

    const sub = [precio1, precio2, precio3, precio4, precio5]
      .reduce((acc, p) => acc + Number(p), 0);

    const porc = obtenerPorcentaje(sub);
    const desc = sub * (porc / 100);
    const tot  = sub - desc;

    setSubtotal(fmt(sub));
    setPorcentaje(porc);
    setDescuento(fmt(desc));
    setTotal(fmt(tot));
    setMensaje("✅ Cálculo realizado.");
  };

  const Limpiar = () => {
    setPrecio1(""); setPrecio2(""); setPrecio3(""); setPrecio4(""); setPrecio5("");
    setSubtotal(""); setPorcentaje(0); setDescuento(""); setTotal("");
    setMensaje("");
  };

  return {
    precio1, setPrecio1,
    precio2, setPrecio2,
    precio3, setPrecio3,
    precio4, setPrecio4,
    precio5, setPrecio5,
    subtotal, porcentaje, descuento, total,
    mensaje,
    Calcular, Limpiar,
  };
};

export default useDiscountCalculator;
