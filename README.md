<p align="center">
  <img src="assets/logo.png" width="160" alt="Logo de TecPendientes">
</p>

# TecPendientes Inspector

**Versión 2.0.0**

TecPendientes Inspector es una extensión para navegadores desarrollada específicamente para estudiantes del Tecnológico de Costa Rica (TEC), cuyo objetivo es mejorar la experiencia de uso de TecDigital y del Sistema de Matrícula.

La extensión facilita la organización de actividades académicas, la consulta de calificaciones, la navegación entre cursos y comunidades, y el acceso a las valoraciones de profesores durante el proceso de matrícula.

Todas estas funcionalidades se integran directamente en las plataformas existentes, sin necesidad de utilizar aplicaciones adicionales.

## Enlaces de descarga

| Navegador | Enlace |
| :---: | :--- |
| <img src="https://www.google.com/chrome/static/images/chrome-logo-m100.svg" width="65" alt="Google Chrome"> | [Google Chrome Web Store](https://chromewebstore.google.com/detail/tecpendientes-inspector/nabnemlmbmfacecaecfeablipcldgnfa) |
| <img src="https://upload.wikimedia.org/wikipedia/commons/9/98/Microsoft_Edge_logo_%282019%29.svg" width="65" alt="Microsoft Edge"> | [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/ljijiplmjogdmhkehhhdlobkfbkfgldk) |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firefox/firefox-original.svg" width="65" alt="Mozilla Firefox"> | [Mozilla Firefox Add-ons](https://addons.mozilla.org/es-ES/firefox/addon/tecpendientes-inspector/) |

## Características

### Gestión de actividades académicas

- Detecta automáticamente los cursos actuales del estudiante.
- Consulta las actividades disponibles en cada curso.
- Ignora cursos en los que el usuario posee permisos administrativos.
- Organiza las actividades según su estado:
  - **Pendientes:** actividades cuyo plazo de entrega aún no ha finalizado y que no cuentan con una entrega realizada.
  - **Entregadas:** actividades que cuentan con una entrega realizada y cuyo plazo aún no ha finalizado.
  - **Cerradas recientemente:** actividades cuyo plazo de entrega finalizó durante los últimos siete días.
- Ordena las actividades según su fecha límite.
- Muestra el tiempo restante para cada entrega.
- Resalta en color rojo las actividades pendientes que vencen en 48 horas o menos.
- Identifica las actividades que no requieren realizar una entrega en TecDigital.
- Permite acceder al módulo de evaluaciones correspondiente a cada actividad.
- Ignora actividades que no tienen una fecha límite definida.

### Integración con el calendario

- Consulta los eventos disponibles en el calendario de TecDigital.
- Integra los eventos académicos directamente en el panel de actividades.
- Permite visualizar actividades y compromisos académicos desde un mismo apartado.

### Cursos y comunidades

- Reorganiza las secciones de cursos y comunidades de TecDigital.
- Presenta los cursos agrupados por período académico.
- Permite desplegar y contraer períodos académicos y comunidades.
- Conserva los enlaces originales de TecDigital.
- Facilita la navegación entre cursos actuales e históricos.

### Consulta rápida de calificaciones

- Muestra las calificaciones directamente en la página principal de TecDigital.
- Permite consultar la nota total y la nota final de cada curso.
- Incluye las calificaciones de períodos académicos anteriores.
- Actualiza automáticamente las calificaciones del período actual.
- Almacena localmente las calificaciones históricas para evitar consultas repetitivas.

### Integración con el Sistema de Matrícula

- Consulta el directorio público de profesores del TEC disponible en MisProfesores.com.
- Identifica automáticamente los profesores asociados a los grupos de matrícula.
- Muestra la calificación promedio y la cantidad de opiniones debajo del nombre de cada profesor.
- Incluye un enlace directo al perfil del profesor en MisProfesores.com.
- Detecta automáticamente los grupos desplegados por el estudiante.
- Conserva la estructura original del Sistema de Matrícula.

Las valoraciones se distinguen mediante los siguientes colores:

| Calificación | Color |
| :--- | :--- |
| De 8 a 10 | Verde |
| De 6 a menos de 8 | Amarillo |
| Menor a 6 | Rojo |
| Sin información o calificación | Gris |

Las valoraciones provienen de MisProfesores.com y no corresponden a evaluaciones oficiales del Tecnológico de Costa Rica.

### Panel de configuración

La extensión incorpora un menú emergente accesible desde su icono en la barra de herramientas del navegador.

Este menú permite activar o desactivar independientemente las siguientes funcionalidades:

- Actividades y calendario.
- Cursos, comunidades y calificaciones.
- Valoraciones de profesores en matrícula.

Las preferencias se guardan automáticamente y los cambios se aplican sin necesidad de recargar las páginas.

Todas las funcionalidades se encuentran activadas por defecto.

### Rendimiento y almacenamiento local

- Utiliza un sistema de caché para reducir las solicitudes innecesarias.
- Muestra la información almacenada mientras consulta los datos actualizados.
- Actualiza periódicamente las actividades y calificaciones del período actual.
- Mantiene almacenadas las calificaciones de períodos académicos anteriores.
- Separa la información académica almacenada por cuenta de usuario.
- Actualiza el directorio de profesores de MisProfesores.com cada 24 horas cuando se utiliza la funcionalidad de matrícula.
- Conserva la información previamente almacenada cuando una consulta no puede completarse.
- Evita realizar consultas asociadas exclusivamente a funcionalidades desactivadas.

## Vista general

Al ingresar a TecDigital, TecPendientes agrega un nuevo apartado denominado **Mis actividades** debajo del panel de aplicaciones.

<p align="center">
  <img src="assets/Ejemplo.png" width="800" alt="Vista general de TecPendientes en TecDigital">
</p>

Mientras la información está siendo procesada, el panel muestra un indicador de carga o la información disponible en caché.

La extensión también reorganiza las secciones de cursos y comunidades, incorpora las calificaciones académicas y permite consultar las valoraciones de profesores directamente desde el Sistema de Matrícula.

## Privacidad

TecPendientes funciona utilizando la sesión de TecDigital que el usuario ya tiene iniciada en su navegador.

- La extensión no solicita ni almacena directamente las credenciales del usuario.
- La información académica es procesada localmente en el navegador.
- Las actividades, calificaciones y preferencias se almacenan mediante el sistema de almacenamiento local de la extensión.
- La información académica almacenada se mantiene separada por cuenta de usuario.
- TecPendientes no envía información académica ni personal del estudiante a servidores propios.
- Las consultas a MisProfesores.com se realizan sin incluir las credenciales, información académica o identidad del estudiante.
- La búsqueda y asociación de profesores se realiza localmente en el navegador.

Para más información, consulte la política de privacidad del proyecto.

## Permisos

TecPendientes utiliza únicamente los permisos necesarios para proporcionar sus funcionalidades.

| Permiso o dominio | Finalidad |
| :--- | :--- |
| `storage` | Almacenar preferencias de configuración y mantener la caché de información. |
| `tecdigital.tec.ac.cr` | Consultar actividades, cursos, comunidades, calificaciones y eventos del calendario. |
| `tec-appsext.itcr.ac.cr` | Integrar las valoraciones de profesores en el Sistema de Matrícula. |
| `costarica.misprofesores.com` | Consultar el directorio público de profesores del TEC. |

## Instalación para desarrollo

### Google Chrome

1. Clone o descargue este repositorio.
2. Abra Google Chrome.
3. Ingrese a `chrome://extensions`.
4. Active **Modo de desarrollador**.
5. Seleccione **Cargar extensión sin empaquetar**.
6. Seleccione la carpeta correspondiente a Chrome que contiene el archivo `manifest.json`.
7. Ingrese normalmente a TecDigital o al Sistema de Matrícula.

### Microsoft Edge

1. Clone o descargue este repositorio.
2. Abra Microsoft Edge.
3. Ingrese a `edge://extensions`.
4. Active **Modo de desarrollador**.
5. Seleccione **Cargar desempaquetada**.
6. Seleccione la carpeta correspondiente a Chrome y Edge que contiene el archivo `manifest.json`.
7. Ingrese normalmente a TecDigital o al Sistema de Matrícula.

### Mozilla Firefox

1. Clone o descargue este repositorio.
2. Abra Mozilla Firefox.
3. Ingrese a `about:debugging#/runtime/this-firefox`.
4. Seleccione **Cargar complemento temporal**.
5. Seleccione el archivo `manifest.json` correspondiente a Firefox.
6. Ingrese normalmente a TecDigital o al Sistema de Matrícula.

En Firefox, la instalación temporal se elimina al cerrar completamente el navegador.

Para realizar una instalación permanente, se recomienda utilizar la versión publicada en Mozilla Firefox Add-ons.

## Compatibilidad

TecPendientes está desarrollado como una extensión basada en **Manifest V3**.

Actualmente es compatible con:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Otros navegadores basados en Chromium que admitan extensiones Manifest V3 compatibles.

Las versiones para Chromium y Firefox comparten las mismas funcionalidades, con las adaptaciones necesarias en sus respectivos archivos `manifest.json`.

## Tecnologías utilizadas

- JavaScript.
- HTML.
- CSS.
- WebExtensions API.
- Manifest V3.
- Fetch API.
- DOMParser.
- MutationObserver.
- Storage API.

## Novedades de la versión 2.0.0

- Rediseño de las secciones de cursos y comunidades.
- Consulta directa de calificaciones actuales e históricas.
- Integración con MisProfesores.com en el Sistema de Matrícula.
- Identificación automática de profesores.
- Panel de configuración de funcionalidades.
- Sistema de caché persistente.
- Separación de información académica por cuenta de usuario.
- Actualización automática de información.
- Mejoras de rendimiento y reducción de solicitudes innecesarias.
- Mejoras de compatibilidad entre navegadores.
- Actualización de la identidad visual de la extensión.

## Estado del proyecto

TecPendientes Inspector se encuentra actualmente disponible en su versión 2.0.0 y continúa en desarrollo.

El proyecto busca mejorar progresivamente la experiencia académica de los estudiantes del Tecnológico de Costa Rica.

Algunas funcionalidades pueden cambiar conforme se realicen nuevas pruebas, se incorporen mejoras o se produzcan modificaciones en TecDigital, el Sistema de Matrícula o MisProfesores.com.

## Limitaciones

- El funcionamiento de la extensión depende de la estructura y disponibilidad de las plataformas con las que se integra.
- Los cambios realizados por estas plataformas pueden afectar temporalmente algunas funcionalidades.
- Las calificaciones mostradas en TecDigital dependen de la información registrada por los docentes.
- Las valoraciones de profesores dependen de la información pública disponible en MisProfesores.com.
- La asociación de profesores se realiza mediante coincidencias de nombres y apellidos, por lo que pueden existir coincidencias incorrectas o profesores sin información disponible.

## Aviso

TecPendientes es un proyecto independiente de iniciativa estudiantil y no es una extensión oficial del Tecnológico de Costa Rica, TecDigital, el Sistema de Matrícula ni MisProfesores.com.

La extensión complementa las funcionalidades de estas plataformas y no sustituye sus mecanismos oficiales de consulta.

Los nombres y marcas mencionados pertenecen a sus respectivos propietarios.

## Contribuciones

Las sugerencias, reportes de errores y contribuciones son bienvenidas.

Puede utilizar la sección de **Issues** del repositorio para:

- Reportar errores.
- Proponer nuevas funcionalidades.
- Sugerir mejoras de diseño.
- Informar problemas de compatibilidad.
- Compartir experiencias de uso.

## Licencia

Este proyecto se distribuye bajo una licencia de uso no comercial.

Consulte el archivo de licencia del repositorio para conocer las condiciones de uso, modificación y distribución.

---

<p align="center">
  Desarrollado por estudiantes, para estudiantes del Tecnológico de Costa Rica.
</p>
Consulte el archivo `LICENSE` para obtener más información.
