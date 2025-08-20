import React from "react";




export default function ProductForm({
  precio1, setPrecio1,
  precio2, setPrecio2,
  precio3, setPrecio3,
  precio4, setPrecio4,
  precio5, setPrecio5,
  Calcular, Limpiar,
  mensaje
}) {



  return (
      <form onSubmit={(e) => { e.preventDefault(); Calcular(); }}>
      <div style={{ marginBottom: "8px" }}>
        <label>Producto 1: </label>
        <input type="text" value={precio1} onChange={(e) => setPrecio1(e.target.value)} />
        </div>
      <div style={{ marginBottom: "8px" }}>
        <label>Producto 2: </label>
        <input type="text" value={precio2} onChange={(e) => setPrecio2(e.target.value)} />
      </div>
      <div style={{ marginBottom: "8px" }}>
        <label>Producto 3: </label>
        <input type="text" value={precio3} onChange={(e) => setPrecio3(e.target.value)} />
      </div>
      <div style={{ marginBottom: "8px" }}>
        <label>Producto 4: </label>
        <input type="text" value={precio4} onChange={(e) => setPrecio4(e.target.value)} />
      </div>
      <div style={{ marginBottom: "8px" }}>
        <label>Producto 5: </label>
        <input type="text" value={precio5} onChange={(e) => setPrecio5(e.target.value)} />
      </div>

        <button type="submit">Calcular</button>
        <button type="button" onClick={Limpiar} style={{ marginLeft: "8px" }}>
        Limpiar
      </button>

      {mensaje && (
        <p style={{ marginTop: "10px", color: mensaje.startsWith("") ? "red" : "green" }}>
          {mensaje}
        </p>
      )}
    </form>
  );
}
