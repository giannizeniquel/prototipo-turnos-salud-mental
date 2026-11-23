# Turnos Salud Mental — Hospital Perrando | Prototipo

Prototipo navegable del flujo **Paciente → Administrativa → Profesional** para Salud Mental, Hospital Dr. Julio C. Perrando, Resistencia, Chaco.

> **Esto es un boceto, no el sistema real.**
> Datos inventados (Gianni, Dra. X, orden SM-8472, protocolo 2026-11873).
> Guarda solo en este navegador con localStorage para simular persistencia. No guarda en servidor, no pide login, no se conecta a Tu Gobierno Digital (TGD).

## Para qué sirve

Como el carpintero que muestra el boceto del mueble antes de construirlo: para que la jefa de servicio vea el sistema andando, aunque sea con datos de ejemplo, y diga qué cambiar antes de construir el sistema real.

Si la jefa aprueba el flujo, se construye el sistema real en Symfony + PostgreSQL integrado a TGD.

## Cómo verlo

### Opción 1 — GitHub Pages (recomendada para mostrar)

1. Subí todos los archivos de esta carpeta a un repo en GitHub (ej: `prototipo-turnos-salud-mental`).
2. En GitHub: Settings → Pages → Source: `main` / `/ (root)` → Save.
3. Te da un link tipo `https://tu-usuario.github.io/prototipo-turnos-salud-mental/`
4. Mandá ese link por WhatsApp a la jefa. Abre en cualquier celular, sin instalar nada.

### Opción 2 — Local

Abrí `index.html` con doble click o con un servidor simple:

```bash
npx --yes serve . -l 3000
# abrir http://localhost:8000
```

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Archivos

| Archivo               | Qué es                                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `index.html`          | Pantalla de inicio — elige rol: Paciente / Administrativa / Profesional                                           |
| `style.css`           | Estilos vanilla, mobile-first, botones grandes                                                                    |
| `paciente.html`       | Gianni: ve orden SM-8472 vigente, saca turno Jueves 20/11 13hs, ve protocolo 2026-11873 + QR                      |
| `profesional.html`    | Dra. X: lista de hoy 12 citados a las 13hs, atiende a Gianni, genera orden SM-8490 + QR                           |
| `administrativo.html` | María: bandeja 3 solicitudes, agenda por bloques, órdenes recientes, crear / cancelar bloque entero               |
| `app.js`              | Persistencia simulada con localStorage — hace que lo que hacés en un rol se vea en los otros, en el mismo celular |
| `README.md`           | Este archivo                                                                                                      |

## El caso de ejemplo (el mismo en los 3 roles)

- **Paciente:** Gianni Z., DNI 33.456.789
- **Profesional:** Dra. X, Psicóloga
- **Orden:** SM-8472, creada 10/11, vence 17/11, vigente
- **Bloque:** Jueves 20/11, 13 a 16hs, Dra. X, 12 cupos, quedan 4
- **Turno:** Jueves 20/11, 13hs, protocolo 2026-11873
- **Orden nueva:** SM-8490, vigente hasta 20/12 (la genera la Dra. X en consulta)

## Mapa de flujos — por dónde empieza y cómo se conectan

El prototipo muestra el circuito completo, no solo Paciente → Administrativa → Profesional:

**Flujo 0 Guardia → Flujo 1 Paciente con orden → Flujo 2 Administrativa → Flujo 3 Profesional → vuelve a Flujo 1 con orden nueva**

Por dónde empieza cada persona:

- **Primera vez, nunca tuvo orden:** empieza en Flujo 0 Guardia. Ejemplo: Ana R.
- **Ya tiene orden vigente:** empieza en Flujo 1 Paciente. Ejemplo: Gianni con SM-8472.
- **Ya tiene turno y va a consulta:** entra en Flujo 3 Profesional, lo atiende la Dra. X.
- **Administrativa:** entra en cualquier momento en Flujo 2, para validar, aprobar, reprogramar, crear o cancelar bloque.

Ningún flujo borra al anterior. Flujo 0 genera la primera orden. Flujo 3 genera la orden nueva. Las dos vuelven a Flujo 1.

## Flujo 0 — Ingreso por primera vez por Guardia, solo Perrando

1. **Llega persona a la Guardia.** La reciben, le toman datos en papel y motivo de la consulta, le indican que espere y que ya será atendida.
2. **Equipo de 2 o 3 profesionales la llama.** Pueden ser psicólogos, un psiquiatra o un médico especializado en salud mental, o solo psicólogos. La atienden en un consultorio en privado.
3. **Termina la atención, revisión en equipo.** Le indican que espere, van a revisar el caso con los profesionales dentro de la Guardia.
4. **Salen con 3 salidas juntas:**
    - Medicación: le proveen medicación al instante, con receta firmada en papel y indicaciones. En prototipo solo se muestra "Receta entregada en papel firmada". No se guarda droga, dosis ni indicaciones.
    - Control en Guardia: le indican fecha y hora para volver a control a la Guardia.
    - Derivación: le dan receta para solicitar turno con psicólogo y psiquiatra. Esa es la orden de derivación, por ejemplo SM-8472, con código y QR.

Flujo 0 termina donde empieza Flujo 1. Ana R. es una paciente que acaba de salir de Flujo 0.

## Flujo 1 — Paciente con orden, pide turno

**Quién:** Gianni Z., DNI 33.456.789, con orden SM-8472 vigente.
**Dónde:** `paciente.html`

**Qué puede hacer:**

- Ver sus órdenes: vigente, usada, vencida.
- Ver detalle y QR de la orden vigente.
- Elegir bloque: Jueves 20/11 13 a 16hs, Martes 25/11 13 a 16hs, Jueves 27/11 8 a 11hs.
- Agregar nota opcional, por ejemplo "Prefiero a la mañana porque trabajo a la tarde".
- Confirmar turno, ver turno confirmado con protocolo 2026-11873 + QR.
- Cancelar turno, cambiar día.

**Qué debe hacer:**

- Entrar con DNI y código de orden.
- Llegar a la hora del bloque, no a hora exacta. Todos los del bloque llegan a la misma hora, la profesional los llama por prioridad.
- Llevar DNI y orden en papel a mesa de entrada, mostrar pantalla con protocolo si le piden.

**Qué NO puede hacer en prototipo:**

- No puede sacar turno sin orden vigente.
- No puede sacar turno en el pasado, solo hacia adelante.
- No puede ver historia clínica, no hay. No puede ver medicación, no hay.

## Flujo 2 — Administrativa gestiona

**Quién:** María, Administrativa, mesa de entrada.
**Dónde:** `administrativo.html`

**Qué puede hacer:**

- Ver bandeja de solicitudes pendientes: 1. Gianni sacar turno, 2. Ana R. primera vez, 3. Carlos M. reprogramar.
- Aprobar solicitud de Gianni, pedir más info, rechazar con motivo.
- Validar y crear orden para Ana R., primera vez sin orden, con DNI + derivación adjunta.
- Mover turno de Carlos M. de Jueves 20/11 a Martes 25/11, liberar cupo del Jueves.
- Ver agenda por bloques: Jueves 20/11 9 de 12, Martes 25/11 10 de 12, Jueves 27/11 4 de 12.
- Crear nuevo bloque: día, horario, profesional, cupo máximo.
- Cancelar bloque entero: avisa a los 12 y los deja para reubicar, no cancela de a uno.
- Ver órdenes recientes: SM-8472, SM-8480, SM-8201.

**Qué debe hacer:**

- Validar DNI + derivación antes de crear orden para primera vez.
- Aprobar solo si la orden está vigente.
- Si cancela bloque entero, dejar a los pacientes para reubicar, no borrarlos.
- Respetar que la orden en papel con firma y sello sigue siendo la que vale. Lo digital es espejo.

**Qué NO debe hacer:**

- No puede atender pacientes, eso es del Profesional.
- No puede generar orden clínica, solo validar y crear orden de derivación administrativa.
- No puede borrar lo que el usuario está cargando.

## Flujo 3 — Profesional atiende y genera orden nueva

**Quién:** Dra. X, Psicóloga, profesional tratante.
**Dónde:** `profesional.html`

**Qué puede hacer:**

- Ver lista de hoy: Jueves 20/11, 13 a 16hs, 12 citados a las 13hs, 4 ya atendidos, 7 en espera, 1 no vino.
- Ver pacientes de hoy con orden y hora de llegada.
- Atender a Gianni, que está en consultorio, marcar ATENDIENDO.
- Elegir qué pasó en consulta: Control realizado necesita nueva orden, Alta no necesita nueva orden, Derivación a otro profesional.
- Agregar nota opcional para la orden nueva.
- Generar nueva orden + QR, por ejemplo SM-8490 vigente hasta 20/12.
- Dejar orden abierta para completarla después.
- Terminar y llamar al siguiente.
- Ver próximos bloques: Martes 25/11 10 de 12, Jueves 27/11 3 de 12.

**Qué debe hacer:**

- Llamar a los pacientes del bloque por orden de prioridad, no por orden de llegada.
- Generar orden nueva en papel con firma y sello, además del espejo digital con QR.
- Si genera orden nueva, el paciente la ve en su celular como orden vigente, para sacar otro turno. Así Flujo 3 vuelve a Flujo 1.

**Qué NO debe hacer:**

- No debe guardar historia clínica, diagnóstico, receta. En prototipo solo elige qué pasó y nota administrativa.
- No debe mandar WhatsApp real, no hay.
- No debe borrar turnos de otros profesionales.

## Ejemplo corrido — Flujo 0 + 1 + 2 + 3 juntos

1. Ana R. llega por primera vez a Guardia, Flujo 0, le dan derivación para Psicólogo.
2. Ana R. entra como Paciente, Flujo 1, con DNI + derivación, saca turno.
3. María, Flujo 2, valida DNI + derivación, aprueba, ve la agenda.
4. Dra. X, Flujo 3, atiende a Ana R., genera orden nueva.
5. Ana R. vuelve a Flujo 1, ya tiene orden nueva vigente, puede sacar otro turno.

Gianni ya está en el paso 2 de ese ejemplo, con SM-8472. Carlos M. está en el paso de reprogramar, dentro de Flujo 2.

## Canal, horario y orden en papel — reglas para todos los flujos

- Todos los pacientes de un bloque llegan a la misma hora. La profesional los llama por prioridad. No es hora exacta, es bloque.
- La orden en papel con firma y sello sigue existiendo. Lo digital es espejo con QR, no reemplazo.
- Canal para pedir turno en la vida real: el que esté disponible en ese momento, en horarios de atención. Antes IPITA 6 a 8am, ahora WhatsApp mismo horario, con foto DNI + orden. En prototipo, el paciente elige directo en pantalla, no manda WhatsApp para esto. El WhatsApp se explica como texto, no se manda de verdad.
- Horario de atención configurable por servicio, no hardcodeado. Pregunta 18 para la jefa: ¿Salud Mental es 6-8 o 6-10 como dice la placa del hospital?
- Ninguna acción borra lo que el usuario está cargando.
- Lenguaje simple, botones grandes, sin jerga. El código (SM-8472) chiquito para la administrativa, lo grande es lo que entiende el paciente.

## Cómo mostrarlo en la reunión con la jefa — 5 minutos

1. **1 min — Profesional:** Entrar como Dra. X → Atender a Gianni → Generar orden SM-8490 con QR.
2. **2 min — Paciente:** Entrar como Gianni → Ver orden vigente → Sacar turno Jueves 13hs → Ver turno confirmado + protocolo.
3. **2 min — Administrativa:** Entrar como María → Aprobar solicitud → Ver agenda por bloques → Mostrar Cancelar bloque entero.

**Si hay 2 minutos más, mostrar Flujo 0:** Contar con Ana R. como ejemplo, primera vez por Guardia → le dan derivación → con esa derivación saca turno. No hace falta pantalla nueva para contarlo, se cuenta con la bandeja de María donde Ana R. ya aparece como primera vez.

## Reglas que el prototipo ya respeta

- Todos los pacientes de un bloque llegan a la misma hora. La profesional los llama por prioridad. No es hora exacta, es bloque.
- La orden en papel con firma y sello sigue existiendo. Lo digital es espejo con QR, no reemplazo.
- Horario de atención configurable por servicio (no hardcodeado). Pregunta 18 para la jefa: ¿Salud Mental es 6-8 o 6-10 como dice la placa del hospital?
- Ninguna acción borra lo que el usuario está cargando.
- Lenguaje simple, botones grandes, sin jerga. El código (SM-8472) chiquito para la administrativa, lo grande es lo que entiende el paciente.

## Persistencia simulada (localStorage)

`app.js` guarda en `localStorage` la clave `turnos-sm-prototipo-v1`: si Gianni confirma turno, la administrativa lo ve aprobado; si la Dra. X genera SM-8490, Gianni la ve como nueva orden. Es solo en el mismo navegador/celular. Botón “Resetear prototipo” vuelve a los datos iniciales. En el sistema real esto lo hace PostgreSQL con lock y auditoría.

## Qué NO hace este prototipo

- No guarda datos reales
- No tiene login / TGD
- No manda WhatsApp real
- No tiene base de datos
- No controla cupos de verdad (si dos personas aprietan al mismo tiempo, no hay lock — eso sí va en el sistema real con PostgreSQL)

## Próximo paso

Si la jefa aprueba el flujo, el sistema real se construye con:
Symfony monolith + PostgreSQL + Twig + Tailwind + HTMX + Turbo + Mercure (2 topics), integrado a TGD, con servicio como entidad configurable.

---

Prototipo v1 • Vanilla HTML/CSS/JS • Sin base de datos • Para documentación del paso 1
