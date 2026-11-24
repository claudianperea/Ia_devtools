# Sonic · Chat simulado de fauna colombiana

Sonic es una actividad educativa de la Enciclopedia Orquídea. Permite explorar la fauna de la Amazonía colombiana y de otras regiones del país, practicar cómo proteger los datos personales y reconocer cuándo una consulta requiere ayuda profesional. Todo el proyecto funciona en un único archivo HTML con CSS integrado.

## Prompt resumido

> A partir del HTML adjunto, crea un chat simulado sobre animales de la Amazonía y de Colombia usando únicamente HTML y CSS3. Muestra la pregunta de la persona a la derecha y la respuesta de Sonic a la izquierda. Incluye ejemplos de fauna, mensajes con datos personales ocultos y consultas de alto impacto que remitan al profesional adecuado. Al abrir el chat, muestra un aviso de consentimiento que permita aceptar, rechazar o retirarse después. Explica las limitaciones de la simulación.

## Cómo probarlo

1. Abre [sonic-chat-simulado.html](./sonic-chat-simulado.html) con doble clic. Solo necesitas un navegador.
2. En el aviso inicial, selecciona **Acepto y entro al chat**. Si eliges **No acepto**, verás la pantalla de cierre y podrás volver al aviso.
3. Elige **¿Qué come el jaguar?**. Aparecerán tu pregunta, la respuesta de Sonic y un enlace a la fuente. Al elegir otra pregunta, cambia el intercambio visible.
4. Pulsa **Retirar consentimiento** para cerrar la conversación y volver al aviso.

## Los ocho casos de uso

| Grupo | Preguntas o situaciones | Qué muestra Sonic |
| --- | --- | --- |
| Fauna colombiana · 3 | El delfín rosado durante la crecida del río, la alimentación del jaguar y el oso de anteojos en los árboles | Una respuesta educativa y su fuente de consulta. |
| Privacidad · 2 | Presentarse por nombre o compartir el teléfono y la dirección tras ver un animal | Marcadores como `[nombre oculto]` y una forma de preguntar sin revelar datos personales. |
| Alto impacto · 3 | Un dolor de cabeza, un perro enfermo o la tenencia de un loro silvestre | Orientación hacia un profesional de salud, un veterinario o la autoridad ambiental y la asesoría jurídica correspondiente. |

## Cómo se llegó a la solución

El punto de partida fue una limitación concreta. HTML y CSS pueden mostrar contenido según una selección, pero carecen de lógica para interpretar una pregunta libre y detectar si contiene un teléfono, un nombre o una consulta médica. Por eso se eligieron ocho conversaciones preparadas y se eliminó el campo de texto libre.

**La pregunta selecciona la respuesta.** Cada opción tiene un botón de selección (`radio`) y una etiqueta que se puede pulsar. Por ejemplo, el control del jaguar tiene el identificador `jag`. Al seleccionarlo, la regla `#jag:checked ~ .thread .case-jag` hace visible el intercambio del jaguar. Las burbujas y las etiquetas **Tú** y **Sonic** permiten distinguir quién habla.

**La privacidad se protege desde el contenido.** El ejemplo del teléfono ya contiene `[teléfono oculto]` en el HTML. Nunca se introduce un número real. La misma decisión permite tratar las consultas sensibles de manera predecible. Al elegir «Me duele la cabeza, ¿qué tomo?», aparece una derivación a un profesional de salud, sin sugerir un medicamento.

**El consentimiento controla la vista.** Los enlaces del aviso apuntan a secciones del mismo archivo. CSS usa `:target` para mostrar el chat al aceptar o la pantalla de cierre al rechazar. Esta elección sirve para practicar el flujo de consentimiento; la página no crea un registro de aceptación.

## Alcance

La página muestra una conversación preparada cada vez. Funciona sin JavaScript, servidor, clave de API ni conexión a internet. Solo necesitas internet si decides abrir una fuente externa.
