# Turnos Salud Mental — Hospital Perrando | Prototipo

Prototipo navegable del flujo **Paciente → Administrativa → Profesional** para Salud Mental, Hospital Dr. Julio C. Perrando, Resistencia, Chaco.

> **Esto es un boceto, no el sistema real.**
> Datos inventados (Gianni Ejemplo, Lic. Méndez, orden SM-8472, protocolo 2026-11873).
> Guarda solo en este navegador con localStorage para simular persistencia. No guarda en servidor, no pide login, no se conecta a Tu Gobierno Digital (TGD).

## Para qué sirve

Como el carpintero que muestra el boceto del mueble antes de construirlo: para que la jefa de servicio vea el sistema andando, aunque sea con datos de ejemplo, y diga qué cambiar antes de construir el sistema real.

Si la jefa aprueba el flujo, se construye el sistema real en Symfony + PostgreSQL + Twig + Tailwind + HTMX. Login paciente propio y Google en Fase 1. TGD queda como Fase 2 opcional, sujeto a validación con ECOM y sistemas.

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

| Archivo               | Qué es                                                                                                                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`          | Pantalla de inicio — elige rol: Paciente / Administrativa / Profesional                                                                                                                               |
| `style.css`           | Estilos vanilla, mobile-first, botones grandes                                                                                                                                                        |
| `paciente.html`       | Gianni: ve sus órdenes SM-8472 y SM-8473 vigentes, saca turno Jueves 19/11 13:00 hs, ve protocolo 2026-11873 + QR; con la planilla de Diciembre publicada saca turno Jueves 17/12 y ve TUR-2026-11890 |
| `profesional.html`    | Lic. Méndez: lista de hoy 8 citados a las 13:00 hs, atiende a Gianni, genera orden SM-8490 + QR aunque la planilla de Diciembre no esté publicada                                                     |
| `administrativo.html` | María: bandeja de Noviembre, publicar la planilla de Diciembre, agenda por bloques, órdenes recientes, crear / cancelar bloque entero                                                                 |
| `app.js`              | Persistencia simulada con localStorage — hace que lo que hacés en un rol se vea en los otros, en el mismo celular                                                                                     |
| `README.md`           | Este archivo                                                                                                                                                                                          |

## El caso de ejemplo (el mismo en los 3 roles)

- **Paciente:** Gianni Ejemplo, DNI 00.000.000
- **Profesionales:** Lic. Méndez, Valeria (Psicología, Consultorio 17) • Dra. Benítez, Sofía (Psiquiatría, Consultorio 3)
- **Órdenes:** SM-8472 (Psicología) y SM-8473 (Psiquiatría), vigentes desde 11/11
- **Bloque:** Jueves 19/11, a las 13:00 hs, Lic. Méndez, 12 cupos, quedan 4
- **Turno:** Jueves 19/11, 13:00 hs, protocolo 2026-11873
- **Orden nueva:** SM-8490, vigente hasta 20/12 (la genera la Lic. Méndez en consulta)

## Mapa de flujos — por dónde empieza y cómo se conectan

El prototipo muestra el circuito completo, no solo Paciente → Administrativa → Profesional:

**Flujo 0 Guardia → Flujo 1 Paciente con orden → Flujo 2 Administrativa → Flujo 3 Profesional → vuelve a Flujo 1 con orden nueva**

Por dónde empieza cada persona:

- **Primera vez, nunca tuvo orden:** empieza en Flujo 0 Guardia. Ejemplo: Ana R.
- **Ya tiene orden vigente:** empieza en Flujo 1 Paciente. Ejemplo: Gianni con SM-8472.
- **Ya tiene turno y va a consulta:** entra en Flujo 3 Profesional, lo atiende la Lic. Méndez.
- **Administrativa:** entra en cualquier momento en Flujo 2, para validar, aprobar, reprogramar, crear o cancelar bloque.

Ningún flujo borra al anterior. Flujo 0 genera la primera orden. Flujo 3 genera la orden nueva. Las dos vuelven a Flujo 1.

## Flujo 0 — Ingreso por primera vez por Guardia, solo Perrando

1. **Llega persona a la Guardia.** La reciben, le toman datos en papel y motivo de la consulta, le indican que espere y que ya será atendida.
2. **Equipo de 2 o 3 profesionales la llama.** Pueden ser psicólogos, un psiquiatra o un médico especializado en salud mental, o solo psicólogos. La atienden en un consultorio en privado.
3. **Termina la atención, revisión en equipo.** Le indican que espere, van a revisar el caso con los profesionales dentro de la Guardia.
4. **Salen con 3 salidas juntas:**
    - Medicación: le proveen medicación al instante, con receta firmada en papel y indicaciones. En prototipo solo se muestra "Receta entregada en papel firmada". No se guarda droga, dosis ni indicaciones.
    - Control en Guardia: le indican fecha y hora para volver a control a la Guardia.
    - Derivación: le dan receta para solicitar turno con psicólogo y psiquiatra. Esa es la orden de derivación, por ejemplo SM-8472 (Psicología) y SM-8473 (Psiquiatría), con código y QR.

Flujo 0 termina donde empieza Flujo 1. Ana R. es una paciente que acaba de salir de Flujo 0.

## Flujo 1 — Paciente con orden, pide turno

**Quién:** Gianni Ejemplo, DNI 00.000.000, con órdenes SM-8472 y SM-8473 vigentes.
**Dónde:** `paciente.html`

**Qué puede hacer:**

- Ver sus órdenes: vigente, usada, vencida.
- Ver detalle y QR de la orden vigente.
- Elegir bloque: Jueves 19/11 a las 13:00 hs, Martes 24/11 a las 13:00 hs (no disponible en esta demo), Jueves 26/11 a las 13:00 hs.
- Agregar nota opcional, por ejemplo "Prefiero a la mañana porque trabajo a la tarde".
- Confirmar turno, ver turno confirmado con protocolo 2026-11873 + QR.
- Cancelar turno, cambiar día.
- Ver la orden nueva SM-8490 en su perfil aunque la planilla de Diciembre todavía no esté publicada: dice "Orden vigente, sin turnos disponibles todavía" y ofrece "Avisame cuando se publique".
- Con la planilla de Diciembre publicada: bloque Jueves 17/12 a las 13:00 hs (Lic. Méndez, Cons. 17), pedir turno y ver TUR-2026-11890 con protocolo 2026-11890 + QR.

**Qué debe hacer:**

- Entrar con DNI y código de orden.
- Llegar a la hora del bloque, no a hora exacta. Todos los del bloque llegan a la misma hora, la profesional los llama por prioridad.
- Llevar DNI y orden en papel a mesa de entrada, mostrar pantalla con protocolo si le piden.

**Qué NO puede hacer en prototipo:**

- No puede sacar turno sin orden vigente.
- No puede sacar turno si la planilla del mes todavía no está publicada. No se crea solicitud ni cola de espera: solo puede pedir que le avisen.
- No puede sacar turno en el pasado, solo hacia adelante.
- No puede ver historia clínica, no hay. No puede ver medicación, no hay.

## Flujo 2 — Administrativa gestiona

**Quién:** María, Administrativa, mesa de entrada.
**Dónde:** `administrativo.html`

**Qué puede hacer:**

- Ver bandeja de solicitudes de Noviembre: Gianni (pendiente de aprobar).
- Publicar la planilla de Diciembre desde el banner de estado de planillas. Hasta que no la publica, el paciente no puede pedir turno: no hay estado "en espera de planilla" ni se crea solicitud.
- Aprobar solicitud de Gianni, pedir más info, rechazar con motivo.
- Validar y crear orden para Ana R., primera vez sin orden, con DNI + derivación adjunta.
- Mover turno y liberar cupo: de Jueves 19/11 a Martes 24/11.
- Ver agenda por bloques: Jueves 19/11 8 de 12, Martes 24/11 10 de 12, Jueves 17/12 (aparece al publicar la planilla; al confirmar Gianni queda 1 de 12 ocupados y 11 libres).
- Crear nuevo bloque: día, horario, profesional, cupo máximo.
- Cancelar bloque entero: avisa a los 8 y los deja para reubicar, no cancela de a uno.
- Ver órdenes recientes: SM-8472, SM-8480, SM-8301.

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

**Quién:** Lic. Méndez, Valeria, Psicología, profesional tratante.
**Dónde:** `profesional.html`

**Qué puede hacer:**

- Ver lista de hoy: Jueves 19/11, a las 13:00 hs, 8 citados, 4 ya atendidos, 3 por atender, 1 no vino.
- Ver pacientes de hoy con orden y hora de llegada.
- Atender a Gianni (solo con turno confirmado y no atendido), marcar ATENDIENDO.
- Elegir qué pasó en consulta: Control realizado necesita nueva orden (Alta y Derivación no disponibles en esta demo).
- Agregar nota opcional para la orden nueva.
- Generar nueva orden + QR, por ejemplo SM-8490 vigente hasta 20/12, aunque la planilla de Diciembre todavía no esté publicada: la orden se emite igual, sin planilla el paciente la ve pero no puede pedir turno.
- Dejar orden abierta para completarla después (no disponible en esta demo).
- Terminar y llamar al siguiente (no disponible en esta demo).
- Ver próximos bloques: Martes 24/11 10 de 12, Jueves 26/11 3 de 12.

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
4. Lic. Méndez, Flujo 3, atiende a Ana R., genera orden nueva.
5. Ana R. vuelve a Flujo 1, ya tiene orden nueva vigente, puede sacar otro turno.

Gianni ya está en el paso 2 de ese ejemplo, con SM-8472. Cuando la Lic. Méndez genera SM-8490, Gianni la ve en su perfil aunque la planilla de Diciembre no esté publicada: la orden dice "Orden vigente, sin turnos disponibles todavía" y solo puede tocar "Avisame cuando se publique". Cuando María publica la planilla de Diciembre aparece el bloque Jueves 17/12 y recién ahí Gianni pide turno y ve TUR-2026-11890 con QR.

## Canal, horario y orden en papel — reglas para todos los flujos

- Todos los pacientes de un bloque llegan a la misma hora. La profesional los llama por prioridad. No es hora exacta, es bloque.
- La orden en papel con firma y sello sigue existiendo. Lo digital es espejo con QR, no reemplazo.
- Canal para pedir turno en la vida real: el que esté disponible en ese momento, en horarios de atención. Antes IPITA 6 a 8am, ahora WhatsApp mismo horario, con foto DNI + orden. En prototipo, el paciente elige directo en pantalla, no manda WhatsApp para esto. El WhatsApp se explica como texto, no se manda de verdad.
- Horario de atención configurable por servicio, no hardcodeado. Pregunta 18 para la jefa: ¿Salud Mental es 6-8 o 6-10 como dice la placa del hospital?
- Ninguna acción borra lo que el usuario está cargando.
- Lenguaje simple, botones grandes, sin jerga. El código (SM-8472) chiquito para la administrativa, lo grande es lo que entiende el paciente.

## Cómo mostrarlo en la reunión con la jefa — 5 minutos

1. **1 min — Profesional:** Entrar como Lic. Méndez → Atender a Gianni → Generar orden SM-8490 con QR (se emite aunque la planilla de Diciembre no esté publicada).
2. **1 min — Paciente:** Entrar como Gianni → Ver la orden SM-8490 → Mostrar que sin planilla no hay botón de pedir turno, solo "Avisame cuando se publique" → Tocar el aviso y volver a entrar: queda guardado.
3. **2 min — Administrativa:** Entrar como María → Publicar la planilla de Diciembre → Ver el bloque Jueves 17/12 en la agenda → Aprobar solicitud de Noviembre → Mostrar Cancelar bloque entero.
4. **1 min — Paciente otra vez:** Volver a Gianni → "Ya hay turnos publicados" → Pedir turno Jueves 17/12 13:00 hs → Ver TUR-2026-11890 + protocolo + QR.

**Si hay 2 minutos más, mostrar Flujo 0:** Contar con Ana R. como ejemplo, primera vez por Guardia → le dan derivación → con esa derivación saca turno. No hace falta pantalla nueva para contarlo, se cuenta con Ana R. en la lista de hoy de la Lic. Méndez. Sin planilla publicada no aparece solicitud en la bandeja de María: el paciente solo puede pedir que le avisen.

## Reglas que el prototipo ya respeta

- Todos los pacientes de un bloque llegan a la misma hora. La profesional los llama por prioridad. No es hora exacta, es bloque.
- La orden en papel con firma y sello sigue existiendo. Lo digital es espejo con QR, no reemplazo.
- Horario de atención configurable por servicio (no hardcodeado). Pregunta 18 para la jefa: ¿Salud Mental es 6-8 o 6-10 como dice la placa del hospital?
- Ninguna acción borra lo que el usuario está cargando.
- Lenguaje simple, botones grandes, sin jerga. El código (SM-8472) chiquito para la administrativa, lo grande es lo que entiende el paciente.

## Persistencia simulada (localStorage)

`app.js` guarda en `localStorage` la clave `turnos-sm-prototipo-v1`: si Gianni confirma turno, la administrativa lo ve aprobado; si la Lic. Méndez genera SM-8490, Gianni la ve como nueva orden; si Gianni toca "Avisame cuando se publique", queda guardado; y si María publica la planilla de Diciembre, Gianni ve "Ya hay turnos publicados" y puede pedir turno. Es solo en el mismo navegador/celular. Botón “Resetear prototipo” vuelve a los datos iniciales. En el sistema real esto lo hace PostgreSQL con lock y auditoría.

## Qué NO hace este prototipo

- No guarda datos reales
- No tiene login / TGD
- No manda WhatsApp real
- No manda avisos reales: "Avisame cuando se publique" es solo una marca guardada en localStorage, no una notificación
- No tiene base de datos
- No controla cupos de verdad (si dos personas aprietan al mismo tiempo, no hay lock — eso sí va en el sistema real con PostgreSQL)

## Próximo paso

Si la jefa aprueba el flujo, el sistema real se construye con Symfony + PostgreSQL + Twig + Tailwind + HTMX, con servicio como entidad configurable. Login paciente propio y Google en Fase 1. TGD queda como Fase 2 opcional, sujeto a validación con ECOM y sistemas.

---

Prototipo v1 • Vanilla HTML/CSS/JS • Sin base de datos • Para documentación del paso 1
