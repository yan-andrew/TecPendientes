function cargarEstilosTecPendientes() {
    if (document.getElementById("tec-pendientes-estilos")) {
        return;
    }

    const estilos = document.createElement("style");
    estilos.id = "tec-pendientes-estilos";

    estilos.textContent = `
        #tec-pendientes-panel {
            width: 100%;
            box-sizing: border-box;
            margin-top: 12px;
            background: white;
            border: 3px solid #f0f0f0;
            border-radius: 4px;
            font-family: Arial, Helvetica, sans-serif;
            color: #333;
        }

        #tec-pendientes-panel .tp-titulo {
            padding: 10px 12px;
            font-size: 16px;
            font-weight: bold;
            color: #222;
        }

        #tec-pendientes-panel .tp-contenido {
            padding: 0 12px 12px 12px;
        }

        #tec-pendientes-panel .tp-seccion {
            margin-top: 8px;
            margin-bottom: 16px;
        }

        #tec-pendientes-panel .tp-seccion-titulo {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 7px 8px;
            background: #f5f5f5;
            border: 1px solid #e5e5e5;
            font-size: 13px;
            font-weight: bold;
            color: #333;
            cursor: pointer;
            user-select: none;
        }

        #tec-pendientes-panel .tp-seccion-titulo:hover {
            background: #eeeeee;
        }

        #tec-pendientes-panel .tp-seccion-derecha {
            display: flex;
            align-items: center;
            gap: 7px;
        }

        #tec-pendientes-panel .tp-contador {
            padding: 1px 7px;
            background: #e8e8e8;
            border-radius: 10px;
            font-size: 11px;
            font-weight: normal;
            color: #555;
        }

        #tec-pendientes-panel .tp-toggle {
            width: 12px;
            color: #666;
            font-size: 13px;
            font-weight: normal;
            text-align: center;
        }

        #tec-pendientes-panel .tp-seccion-contenido {
            display: block;
        }

        #tec-pendientes-panel .tp-seccion-contenido.tp-cerrado {
            display: none;
        }

        #tec-pendientes-panel .tp-tabla {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            border-left: 1px solid #e5e5e5;
            border-right: 1px solid #e5e5e5;
            border-bottom: 1px solid #e5e5e5;
            background: white;
        }

        #tec-pendientes-panel .tp-tabla th {
            padding: 7px 8px;
            background: #fafafa;
            border-bottom: 1px solid #e5e5e5;
            color: #555;
            font-size: 11px;
            font-weight: bold;
            text-align: left;
        }

        #tec-pendientes-panel .tp-tabla th:last-child {
            width: 115px;
            text-align: right;
        }

        #tec-pendientes-panel .tp-tabla td {
            padding: 8px;
            border-bottom: 1px solid #eeeeee;
            vertical-align: middle;
            font-size: 12px;
        }

        #tec-pendientes-panel .tp-tabla tr:last-child td {
            border-bottom: none;
        }

        #tec-pendientes-panel .tp-nombre {
            color: #0066ff;
            font-size: 12px;
            text-decoration: none;
            cursor: pointer;
        }

        #tec-pendientes-panel .tp-nombre:hover {
            text-decoration: underline;
        }

        #tec-pendientes-panel .tp-curso {
            margin-top: 3px;
            color: #777;
            font-size: 10px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        #tec-pendientes-panel .tp-col-fecha {
            width: 115px;
            text-align: right;
            white-space: nowrap;
            color: #555;
            font-size: 11px;
        }

        #tec-pendientes-panel .tp-tiempo {
            color: #444;
            font-size: 11px;
            font-weight: bold;
        }

        #tec-pendientes-panel .tp-fecha-real {
            margin-top: 2px;
            color: #888;
            font-size: 10px;
            font-weight: normal;
        }

        #tec-pendientes-panel .tp-tabla tr.tp-urgente td {
            background: #fff1f1;
        }

        #tec-pendientes-panel .tp-tabla tr.tp-urgente td:first-child {
            border-left: 3px solid #dc3545;
        }

        #tec-pendientes-panel .tp-tabla tr.tp-urgente .tp-tiempo {
            color: #b42318;
            font-weight: bold;
        }

        #tec-pendientes-panel .tp-tabla tr.tp-urgente .tp-fecha-real {
            color: #9b5555;
        }

        #tec-pendientes-panel .tp-vacio {
            padding: 9px 8px;
            border-left: 1px solid #e5e5e5;
            border-right: 1px solid #e5e5e5;
            border-bottom: 1px solid #e5e5e5;
            color: #888;
            font-size: 11px;
        }

        #tec-pendientes-panel .tp-cargando {
            min-height: 110px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 12px;
            box-sizing: border-box;
            padding: 20px;
            background: #ffffff;
        }

        #tec-pendientes-panel .tp-spinner {
            width: 26px;
            height: 26px;
            box-sizing: border-box;
            border: 3px solid #e5e5e5;
            border-top-color: #5c6f82;
            border-radius: 50%;
            animation: tp-girar 0.8s linear infinite;
        }

        #tec-pendientes-panel .tp-cargando-texto {
            color: #8a8a8a;
            font-size: 12px;
            font-weight: normal;
            text-align: center;
            letter-spacing: 0.1px;
        }

        @keyframes tp-girar {
            from {
                transform: rotate(0deg);
            }

            to {
                transform: rotate(360deg);
            }
        }
            
        #tec-pendientes-cursos,
        #tec-pendientes-comunidades {
            width: 100%;
            box-sizing: border-box;
            margin: 8px 0;
            font-family: Arial, Helvetica, sans-serif;
            color: #333;
        }

        :is(#tec-pendientes-cursos, #tec-pendientes-comunidades) .tp-periodo {
            margin-top: 8px;
            margin-bottom: 8px;
        }

        :is(#tec-pendientes-cursos, #tec-pendientes-comunidades) .tp-periodo-encabezado {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            box-sizing: border-box;
            padding: 7px 8px;
            background: #f5f5f5;
            border: 1px solid #e5e5e5;
            font-family: Arial, Helvetica, sans-serif;
            font-size: 13px;
            font-weight: bold;
            color: #333;
            text-align: left;
            cursor: pointer;
            user-select: none;
        }

        :is(#tec-pendientes-cursos, #tec-pendientes-comunidades) .tp-periodo-encabezado:hover {
            background: #eeeeee;
        }

        #tec-pendientes-cursos .tp-periodo-encabezado > span:last-child {
            width: 12px;
            color: #666;
            font-size: 13px;
            font-weight: normal;
            text-align: center;
        }

        :is(.tp-tabla-cursos, .tp-tabla-comunidades) {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            border-left: 1px solid #e5e5e5;
            border-right: 1px solid #e5e5e5;
            border-bottom: 1px solid #e5e5e5;
            background: white;
        }

        #tec-pendientes-cursos .tp-tabla-cursos th {
            padding: 7px 8px;
            background: #fafafa;
            border-bottom: 1px solid #e5e5e5;
            color: #555;
            font-size: 11px;
            font-weight: bold;
            text-align: left;
        }

        #tec-pendientes-cursos .tp-tabla-cursos th:nth-child(2),
        #tec-pendientes-cursos .tp-tabla-cursos th:nth-child(3) {
            width: 90px;
            text-align: right;
        }

        :is(.tp-tabla-cursos, .tp-tabla-comunidades) td {
            padding: 8px;
            border-bottom: 1px solid #eeeeee;
            vertical-align: middle;
            font-size: 12px;
            overflow-wrap: anywhere;
        }

        :is(.tp-tabla-cursos, .tp-tabla-comunidades) tr:last-child td {
            border-bottom: none;
        }

        :is(#tec-pendientes-cursos, #tec-pendientes-comunidades) a {
            color: #0066ff;
            font-size: 12px;
            text-decoration: none;
            cursor: pointer;
        }

        :is(#tec-pendientes-cursos, #tec-pendientes-comunidades) a:hover {
            text-decoration: underline;
        }

        #tec-pendientes-cursos .tp-tabla-cursos td.tp-nota-curso {
            width: 90px;
            text-align: right;
            white-space: nowrap;
            color: #555;
            font-size: 11px;
        }

        #tec-pendientes-comunidades .tp-periodo-encabezado {
            cursor: default;
        }

        #tec-pendientes-comunidades .tp-comunidad-indicador {
            width: 12px;
            padding: 0;
            background: transparent;
            border: none;
            color: #666;
            font-size: 13px;
            font-weight: normal;
            text-align: center;
            cursor: pointer;
        }
            
        .tp-tabla-cursos[hidden],
        .tp-tabla-comunidades[hidden],
        #tree-dotlrn_class_instance[hidden],
        #tree-dotlrn_club[hidden] {
            display: none !important;
        }
        
        `;

    document.head.appendChild(estilos);
}

function cargarEstilosMatricula() {
    if (document.getElementById("tec-pendientes-matricula-estilos")) return;
    const estilos = document.createElement("style");
    estilos.id = "tec-pendientes-matricula-estilos";
    estilos.textContent = `
        .tableHorarios td.colHoProfesor .tp-profesor-info {
            display: inline-block;
            width: 100%;
            font-size: 12px;
            line-height: 1.4;
            font-weight: normal;
            margin-top: 2px;
            margin-bottom: 3px;
            white-space: nowrap;
        }
        .tp-profesor-bueno {
            color: #198754;
            font-weight: 600;
        }
        .tp-profesor-regular {
            color: #b77900;
            font-weight: 600;
        }
        .tp-profesor-bajo {
            color: #dc3545;
            font-weight: 600;
        }
        .tp-profesor-neutro {
            color: #808080;
        }
        .tableHorarios td.colHoProfesor .tp-profesor-opiniones {
            color: #0066cc;
            font-size: inherit;
            font-weight: normal;
            text-decoration: none;
        }
        .tableHorarios td.colHoProfesor .tp-profesor-opiniones:hover {
            text-decoration: underline;
        }
        @media (prefers-color-scheme: dark) {
            .tp-profesor-bueno {
                color: #4ade80;
            }
            .tp-profesor-regular {
                color: #fbbf24;
            }
            .tp-profesor-bajo {
                color: #f87171;
            }
            .tp-profesor-neutro {
                color: #a3a3a3;
            }
            .tableHorarios td.colHoProfesor .tp-profesor-opiniones {
                color: #60a5fa;
            }
        }
    `;
    document.head.appendChild(estilos);
}