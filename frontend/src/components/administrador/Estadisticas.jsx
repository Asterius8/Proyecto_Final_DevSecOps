
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import "../../styles/estadisticas.css";

function Estadisticas() {

  const [datos, setDatos] = useState(null);

  useEffect(() => {

    const cargarEstadisticas = async () => {

      try {

        const res = await fetch(`${import.meta.env.VITE_API_URL}/estadisticas`);
        const data = await res.json();

        if (data.ok) {
          setDatos(data);
        } else {
          void Swal.fire(
            "Error",
            "No se pudieron cargar las estadísticas",
            "error"
          );
        }

      } catch {
        void Swal.fire(
          "Error",
          "No se pudo conectar al servidor",
          "error"
        );
      }

    };

    void cargarEstadisticas();

  }, []);

  if (!datos) {
    return <p className="est-cargando">Cargando estadísticas...</p>;
  }

  const { resumen, porEspecialidad } = datos;

  const maximo = Math.max(...porEspecialidad.map((e) => e.total), 1);

  return (
    <div className="est-pagina">

      <div className="est-tarjetas">

        <div className="est-tarjeta">
          <span className="est-numero">{resumen.pacientes}</span>
          <span className="est-etiqueta">Pacientes registrados</span>
        </div>

        <div className="est-tarjeta">
          <span className="est-numero">{resumen.medicos}</span>
          <span className="est-etiqueta">Médicos</span>
        </div>

        <div className="est-tarjeta">
          <span className="est-numero">{resumen.citas}</span>
          <span className="est-etiqueta">Citas totales</span>
        </div>

        <div className="est-tarjeta">
          <span className="est-numero">{resumen.citasProximas}</span>
          <span className="est-etiqueta">Citas próximas</span>
        </div>

      </div>

      <div className="est-panel">

        <h3 className="est-titulo">Citas por especialidad</h3>

        {porEspecialidad.length === 0 && (
          <p className="est-vacio">Aún no hay citas registradas</p>
        )}

        {porEspecialidad.map((item) => (
          <div className="est-fila" key={item.Especialidad}>

            <span className="est-nombre">{item.Especialidad}</span>

            <div className="est-fondo">
              <div
                className="est-relleno"
                style={{ width: `${(item.total / maximo) * 100}%` }}
              />
            </div>

            <span className="est-valor">{item.total}</span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Estadisticas;
