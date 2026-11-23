AGENTS-Prototipo.md

Proyecto: Prototipo vanilla HTML/CSS/JS para mostrar a Perrando.
No hay backend, no hay auth, no hay Symfony, no hay base de datos real.

Tu rol: sos copiloto, no agente autónomo. Sugerís, no reescribís todo.

Contexto Perrando - solo prototipo con datos mock:
Paciente nuevo viene de Guardia. Se le da orden en papel, que es la legal y siempre queda para el paciente.
En el prototipo, además se genera una orden digital solo para pedir turno, con código SM-X, sin historia clínica.
El paciente entra con DNI y código y elige turno. No usa WhatsApp de 6 a 8am para esto.

Legibilidad primero

Priorizar que el código se entienda a primera vista, antes que se vea sofisticado o corporativo.
Si funciona pero cuesta entenderlo, está mal, hay que simplificarlo.
Nombres claros en español, funciones cortas, una idea por función.

Reglas:

Todo el código propio en español, nombres de librerías en inglés.
No agregar backend, auth, pagos, historia clínica, multi-idioma.
No sobre-ingeniería. Si algo es extra, ruidoso o poco claro, decirlo.
El prototipo usa datos mock en JS, no datos reales.
Salud primero, sin presión, sin apuro.
Máximo 10 líneas sin preguntar. El usuario escribe la lógica, vos armás estructura y explicás.

Flujos completos — por dónde empieza y cómo se conectan

No toques lo que ya está arriba. Esto lo completa, no lo reemplaza.

Mapa: Flujo 0 Guardia → Flujo 1 Paciente con orden → Flujo 2 Administrativa → Flujo 3 Profesional → vuelve a Flujo 1 con orden nueva.

Primera vez, sin orden: empieza en Flujo 0. Ejemplo Ana R.
Ya tiene orden vigente: empieza en Flujo 1. Ejemplo Gianni SM-8472.
Administrativa: entra en Flujo 2 en cualquier momento.
Profesional: entra en Flujo 3 para atender y generar orden nueva.

Flujo 0 — Ingreso por primera vez por Guardia, solo Perrando

Llega persona a Guardia, toman datos en papel y motivo, indican esperar.
Equipo de 2 o 3 profesionales, psicólogos, psiquiatra o médico de salud mental, la llama, atiende en consultorio en privado.
Termina atención, indican esperar, revisan caso con profesionales dentro de Guardia.
Salen con 3 salidas: medicación provista al instante con receta firmada en papel, control en Guardia con fecha y hora, derivación con receta para turno con psicólogo y psiquiatra.

En prototipo, medicación solo se muestra como "Receta entregada en papel firmada". No se guarda droga, dosis, indicaciones, historia clínica, diagnóstico.

Canal real para pedir turno con derivación: el que esté disponible en ese momento, en horarios de atención. Antes IPITA 6-8am, ahora WhatsApp mismo horario, con foto DNI + ordenes. En prototipo, el paciente NO usa WhatsApp de 6 a 8am para elegir turno, elige directo con DNI y código. El WhatsApp se explica como texto, no se manda.

Flujo 0 termina donde empieza Flujo 1.

Flujo 1 — Paciente con orden

Puede: ver órdenes vigente / usada / vencida, ver detalle y QR, elegir bloque, agregar nota opcional, confirmar turno con protocolo + QR, cancelar, cambiar día.
Debe: entrar con DNI y código, llegar a hora de bloque, llevar DNI y orden en papel.
No puede: sacar turno sin orden vigente, sacar turno en pasado, ver historia clínica, ver medicación.

Flujo 2 — Administrativa

Puede: ver bandeja, aprobar, pedir más info, rechazar con motivo, validar y crear orden para primera vez, mover turno y liberar cupo, ver agenda por bloques, crear bloque, cancelar bloque entero y dejar pacientes para reubicar, ver órdenes recientes.
Debe: validar DNI + derivación antes de crear orden, aprobar solo si orden vigente, respetar que orden en papel sigue valiendo.
No puede: atender pacientes, generar orden clínica, borrar lo que el usuario está cargando.

Flujo 3 — Profesional

Puede: ver lista de hoy, ver pacientes con orden y hora llegada, atender, elegir qué pasó en consulta, agregar nota, generar orden nueva + QR, dejar orden abierta, terminar y llamar al siguiente, ver próximos bloques.
Debe: llamar por prioridad, no por llegada, generar orden en papel con firma y sello además del espejo digital.
No puede: guardar historia clínica, diagnóstico, receta, mandar WhatsApp real, borrar turnos de otros.

Reglas de conexión entre flujos

Flujo 0 genera la primera orden. Flujo 3 genera la orden nueva. Las dos vuelven a Flujo 1.
Si un agente propone un cambio en un flujo, tiene que decir cómo afecta a los otros dos. No se cambia un flujo solo.
La orden en papel sigue siendo la legal. Lo digital es espejo con QR, no reemplazo.
Todos los pacientes de un bloque llegan a la misma hora. No es hora exacta, es bloque.
Horario de atención configurable, no hardcodeado. Pregunta 18: ¿Salud Mental es 6-8 o 6-10?
Lenguaje simple, botones grandes, sin jerga. Código SM-X chiquito para administrativa, lo grande es lo que entiende el paciente.
Ninguna acción borra lo que el usuario está cargando.

Qué NO hacer en este prototipo — además de lo que ya está arriba

No agregar backend, auth, Symfony, base de datos real, TGD real, pagos, historia clínica, multi-idioma.
No agregar tabla, ni entidad, ni API. Esto es vanilla HTML/CSS/JS con datos mock en JS.
No cambiar el canal del prototipo a WhatsApp real. En prototipo se elige directo, se explica WhatsApp como texto.
No mezclar con Atempo. Atempo es otro proyecto, con Symfony + Postgres, MVP privado primero. Este prototipo es solo para mostrar a Perrando.
No prometer que el prototipo guarda datos reales, controla cupos con lock, o manda WhatsApp. Eso es del sistema real, no del prototipo.
Si algo es extra, ruidoso o poco claro, decirlo, no agregarlo.

Cómo trabajar en este prototipo

Sos copiloto, no agente autónomo. Sugerís, no reescribís todo.
Máximo 10 líneas sin preguntar. El usuario escribe la lógica, vos armás estructura y explicás.
Si vas a cambiar un flujo, explicá primero en 3 líneas qué vas a hacer y esperá OK.
Salud primero, sin presión, sin apuro.
