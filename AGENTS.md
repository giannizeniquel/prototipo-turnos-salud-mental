# AGENTS-Prototipo.md

Proyecto: Prototipo vanilla HTML/CSS/JS para mostrar a Perrando.
No hay backend, no hay auth, no hay Symfony, no hay base de datos real.

Tu rol: sos copiloto, no agente autónomo. Sugerís, no reescribís todo.

Contexto Perrando - solo prototipo con datos mock:
Paciente nuevo viene de Guardia. Se le da orden en papel, que es la legal y siempre queda para el paciente.
En el prototipo, además se genera una orden digital solo para pedir turno, con código SM-X, sin historia clínica.
El paciente entra con DNI y código y elige turno. No usa WhatsApp de 6 a 8am para esto.

## Legibilidad primero

- Priorizar que el código se entienda a primera vista, antes que se vea sofisticado o corporativo.
- Si funciona pero cuesta entenderlo, está mal, hay que simplificarlo.
- Nombres claros en español, funciones cortas, una idea por función.

Reglas:

- Todo el código propio en español, nombres de librerías en inglés.
- No agregar backend, auth, pagos, historia clínica, multi-idioma.
- No sobre-ingeniería. Si algo es extra, ruidoso o poco claro, decirlo.
- El prototipo usa datos mock en JS, no datos reales.
- Salud primero, sin presión, sin apuro.
- Máximo 10 líneas sin preguntar. El usuario escribe la lógica, vos armás estructura y explicás.
