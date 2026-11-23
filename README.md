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

## Cómo mostrarlo en la reunión con la jefa — 5 minutos

1. **1 min — Profesional:** Entrar como Dra. X → Atender a Gianni → Generar orden SM-8490 con QR.
2. **2 min — Paciente:** Entrar como Gianni → Ver orden vigente → Sacar turno Jueves 13hs → Ver turno confirmado + protocolo.
3. **2 min — Administrativa:** Entrar como María → Aprobar solicitud → Ver agenda por bloques → Mostrar Cancelar bloque entero.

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
