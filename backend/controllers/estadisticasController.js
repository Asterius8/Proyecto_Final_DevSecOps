'use strict';

const {
    obtenerResumen,
    obtenerCitasPorEspecialidad
} = require("../models/EstadisticasModelo");

exports.obtenerEstadisticas = async function (req, res) {

    try {

        const [resumen, porEspecialidad] = await Promise.all([
            obtenerResumen(),
            obtenerCitasPorEspecialidad()
        ]);

        res.json({
            ok: true,
            resumen: resumen[0],
            porEspecialidad
        });

    } catch (error) {

        console.log(error);

        res.json({
            ok: false,
            errores: ["Error al obtener estadísticas"]
        });

    }

};