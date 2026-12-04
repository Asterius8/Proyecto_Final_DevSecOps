'use strict';

const db = require("../config/db2");

// ================= RESUMEN GENERAL =================
function obtenerResumen() {

    return new Promise((resolve, reject) => {

        const sql = `
        SELECT
            (SELECT COUNT(*) FROM pacientes) AS pacientes,
            (SELECT COUNT(*) FROM medicos) AS medicos,
            (SELECT COUNT(*) FROM citas) AS citas,
            (SELECT COUNT(*) FROM citas WHERE Fecha >= CURDATE()) AS citasProximas
        `;

        db.query(sql, (err, result) => {

            if (err) {
                reject(err);
            } else {
                resolve(result);
            }

        });

    });

}

// ================= CITAS POR ESPECIALIDAD =================
function obtenerCitasPorEspecialidad() {

    return new Promise((resolve, reject) => {

        const sql = `
        SELECT
            m.Especialidad,
            COUNT(*) AS total
        FROM citas c
        INNER JOIN medicos m
            ON c.Medicos_Id_Medicos = m.Id_Medicos
        GROUP BY m.Especialidad
        ORDER BY total DESC
        `;

        db.query(sql, (err, result) => {

            if (err) {
                reject(err);
            } else {
                resolve(result);
            }

        });

    });

}

module.exports = {
    obtenerResumen,
    obtenerCitasPorEspecialidad
};