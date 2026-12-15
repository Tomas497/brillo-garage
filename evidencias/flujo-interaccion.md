# Semana 1 · Trayecto 2 — Flujo de interacción de Brillo Garage

## Objetivo
Una maqueta navegable con preguntas y respuestas, fuentes visibles, errores honestos y una salida hacia atención humana.

## Recorrido
1. **Vacío:** bienvenida, preguntas sugeridas y aviso de límites.
2. **Consulta:** el usuario escribe o elige una pregunta y ve su mensaje a la derecha.
3. **Cargando:** se muestra «Pensando…»; el envío se bloquea brevemente para evitar duplicados.
4. **Respuesta:** si existe información documentada, el asistente muestra la respuesta y enlaza a `fuentes/servicios.md`.
5. **Error:** si no hay información suficiente, se muestra el mensaje honesto y un código identificable.
6. **Asesor:** el botón explica que falta configurar el contacto humano real.
7. **Reinicio:** el usuario vuelve al estado vacío.

```mermaid
flowchart TD
  A[Vacío] --> B[Pregunta]
  B --> C[Cargando: Pensando…]
  C --> D{¿Información verificada?}
  D -->|Sí| E[Respuesta con fuente]
  D -->|No| F[Error honesto]
  E --> B
  F --> G[Reformular]
  F --> H[Solicitar asesor]
  G --> B
  H --> I[Contacto no configurado: aviso]
```

## Conversación de ejemplo
**Usuario:** ¿Qué servicios ofrecen?

**Asistente:** En el catálogo de demostración aparecen lavado exterior, lavado completo, lavado premium y desinfección interior.

**Fuente:** [Catálogo de servicios](../fuentes/servicios.md).

**Usuario:** ¿Cuánto cuesta un lavado?

**Asistente:** No tengo precios, horarios exactos ni disponibilidad verificados. Para evitar dar datos incorrectos, consulta con un asesor.

**Estado:** `SIN_DATOS_VERIFICADOS`.

## Comprobación visual
Abre `index.html` y pulsa **Ver servicios**, después **Consultar precios**, después **Hablar con un asesor** y finalmente **Reiniciar chat**.

## Alcance real
Es una simulación HTML, CSS y JavaScript. No ejecuta un modelo de IA, no consulta una API externa y no realiza reservas.