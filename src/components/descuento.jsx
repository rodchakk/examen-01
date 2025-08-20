import useDiscountCalculator from "../hooks/useDiscountCalculator.js";



export default function Descuento() {
  const {
    precio1, setPrecio1,
    precio2, setPrecio2,
    precio3, setPrecio3,
    precio4, setPrecio4,
    precio5, setPrecio5,
    subtotal, porcentaje, descuento, total,
    mensaje,
    Calcular, Limpiar,
  } = useDiscountCalculator();

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Calculadora de Descuentos</h1>

      <form onSubmit={(e) => { e.preventDefault(); Calcular(); }}>
        <div><label>Producto 1: </label><input value={precio1} onChange={(e) => setPrecio1(e.target.value)} /></div>
        <div><label>Producto 2: </label><input value={precio2} onChange={(e) => setPrecio2(e.target.value)} /></div>
        <div><label>Producto 3: </label><input value={precio3} onChange={(e) => setPrecio3(e.target.value)} /></div>
        <div><label>Producto 4: </label><input value={precio4} onChange={(e) => setPrecio4(e.target.value)} /></div>
        <div><label>Producto 5: </label><input value={precio5} onChange={(e) => setPrecio5(e.target.value)} /></div>

        <button type="submit">Calcular</button>
        <button type="button" onClick={Limpiar} style={{ marginLeft: 10 }}>Limpiar</button>
      </form>

      {mensaje && (
        <p style={{ marginTop: 10, color: mensaje.startsWith("⚠️") ? "red" : "green" }}>
          {mensaje}
        </p>
      )}

      <div style={{ marginTop: 20 }}>
        <h3>Resultados</h3>
        <p><strong>Subtotal:</strong> L {subtotal || "0.00"}</p>
        <p><strong>Descuento:</strong> {porcentaje}% → L {descuento || "0.00"}</p>
        <p><strong>Total a Pagar:</strong> L {total || "0.00"}</p>
      </div>
    </div>
  );
}
