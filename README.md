# Inventario DevOps - Guia de Ejecucion y Gate de Infraestructura

## Requisitos y ubicacion
- VM Ubuntu 24.04 (`ubuntu-gcs-lab`), Node `v24.22.2` y npm `11.19.1`.
- Directorio de trabajo: `/home/vulgarin_tito/gcs-lab/inventario-devops` (extraido desde `Inventario_DevOps_Infraestructura_Linux.zip`, sin usar versiones anteriores completas como starter).

## Comandos de ejecucion y verificacion
1. `npm ci` (instala segun `package-lock.json` sin alterarlo).
2. `npm run lint` (`eslint src test`).
3. `npm run test:coverage` (ejecuta suites de pruebas y reporte de cobertura).
4. Iniciar el servicio local y comprobar:
   - `curl -i http://localhost:3000/health` -> `HTTP/1.1 200 OK` (`{"estado":"ok","revision":"local"}`).
   - `curl -i http://localhost:3000/productos` -> `HTTP/1.1 404 Not Found` (`Cannot GET /productos`, ausencia prevista antes de `CHG-001`).

## Checklist de infraestructura antes de desarrollar inventario (CHG-001)
- [x] Entorno Ubuntu 24.04, Node `v24.22.2` y npm `11.19.1` verificados en `/home/vulgarin_tito/gcs-lab/inventario-devops`.
- [x] Estructura (`src/`, `test/`, `package.json`, `package-lock.json`, etc.) y commit base `696f8a3` revisados.
- [x] `npm run lint` sin errores y `npm run test:coverage` con `12/12` pruebas aprobadas.
- [x] Control temporal `/health` (`200 OK`) y `/productos` (`404 Not Found`) documentado sin confundirlo con fallo de instalacion.
- [ ] Log de CI y entorno de despliegue verificados (`[PENDIENTE]` si aun no se revisaron en esta sesion).
- [ ] Entrega en Moodle sin secretos, credenciales ni `node_modules`, consultando fechas de apertura y cierre en la plataforma.
