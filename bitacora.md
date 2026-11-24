# BITACORA DE DESARROLLO- IA_DEVTOOLS

## Datos generales
    
**Nombre:** Claudia Andrea Perea Mosquera.

**Clan:** Tesla.

**Jornada:** AM.

**Modulo:** 2.

**Tema:** IA: diseño y criterio.

## Introducción

Este modulo trata sobre la creacion de una IA de manera responsable y controlada, con factores eticos para que su comportamiento sea adecuado, y asi esta pueda interacuar con usuarios reales proteginedo sus datos, actuando con sesgos y dando respuesta a preguntas de alto impacto que talvez mi IA no debria de contestar por que son temas delicados que requieren de un humano para ser contestadas o atendidas.

## Objetivos

Principal: Articular y comprender los temas de IA con HTML/CSS, algoritmia, JavaScript, bases de datos, arquitectura, backend, frameworks y nube. 

Secundarios:
- Traducir un caso de uso de IA en una experiencia de usuario concreta y una primera propuesta de interfaz.
- Identificar impactos y responsabilidades asociados al diseño, despliegue y uso de sistemas de Inteligencia Artificial.
- Reconocer proveedores, tipos de modelos y criterios básicos para seleccionar una API de IA según el caso de uso.

## Desarrollo de actividades

### Semana 1:La maqueta del asistente

Con mi celula construimos un chatbot orientado a consultas sobre la fauna de colombia, la idea que surgio para la creacion del chat bot es tener una ia que me responda las preguntas que pueda tener el usuario sobre cualquier animal de colombia, que esta consulte la informacion en la web y me arroje la respuesta junto con el enlase de la fuente en la que se baso para dar respuesta.

El pront utilizado para crear la pagina se lo pedimos a gemini y este pront se lo dimos a chatGPT para que generara la pagina, despues de esto a chatGpt le fuimos dando indicaciones sobre que es lo que queriamos cambiar y los problemas que tenia al intentar buscar, dado que unque la primera interfaz fuera bonita y mas menos funcional sin java no se podia hacer mucho, entonces para solucionar a chat se le indico que para consultar las personas debeberan elegir algunas de nuestras preguntas preparadas, y asi el chat bot puede lar una respuesta, ya que solo se utilizo HTML y CSS para la actividad de la semana uno.

Su interfaz esta inspirada en las laminas de chocolatina Jet, de hay sacamos el tipo de letra, los colores y las imagenes utilizadas. la intefaz tienes una imagen de fondo, una una seccion centrada en la que esta ubicado el chat bot con una barra de busquedad y debajo de este se pueden ver laminas de algunos animales. 

### Semana 2: IA responsable desde el inicio

Implementamos javascrip en nuestro chatbot de modo que ejecute las reglas responsables que debe tener una IA para aprender sobre lo importante que es tener responsabilidad de lo que puede llegar a ocurrir si un usuario utiliza mal tu IA y las reponsabilidades que tenemos hacia la utilizacion de los datos personales y como debemos manejarlos.
- Los sesgos
- Politica de privacidad y manejo de datos.
- Respuestas ante preguntas de alto impacto 

A nuesta Pagina se le realizaron varias modificaciones para uq efuera mas parecido a un chatbot comun, se elimino la secion de laminas de la parte de abajo, se caombio el fondo a una imagen de animales y centrado esta el cuadro del chatbot, el cual cuando se escogen las preguntas este da su respuesta. estas fueron modificaciones que se le indicaron a chatGPT parta que todo que dara asi.

## Herramientas y tecnologias utilizadas

| Herramienta | ¿para que la utilize? |
| --- | ---|
| Gemini IA | generar el pront que utizariamos para la creacion de la pagina web |
|ChatGPT| creacion de HTML y CSS, todas las modificaciones y ajustes se le piediero y se realizaron chatGPT|

## DIficultades encontradas

**Problema 1:** No se enviaba nada y no genraba una repuesta a raiz de que no bebiamos utilizar javascrip para la pirmera semana. 
**Problema 2:** Cuando tratamos de solucionar el problema 1, la ia nos entregaba pagina con el mismo error y cada vez peor.

## Soluciones Implementadas

- para el problema 1, utilizamos mas tokens para corregir la falla y buscar una solucion que nos permitiera utilizar el chat bot sin java y la solucion fue utilizar preguntas prediseñadas y respuestar guardadas.

- para el problema 2, le pedimos a Gemini que corrigiera el pront para que este tenga los cambios y las cosas que no tuvimos en cuenta en primera instancia, este pront se lo pase a chatGPT en un nuevo chat para que me generara una nueva pagina tomando la anterior como referencia para los colores y tipografia, asi se dio el resultado de la version uno de SONIC-IA DE FAUNA, ademas despues de esto tambien se usaron dos tokens mas.

## Evidencia

**Enivdencia 1:** Semana 1 - codigo de la version 1 de Sonic-ia de fauna.
    ```<!-- <!doctype html> -->
    <html lang="es-CO">
    <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Explora la fauna de Colombia con Sonic, un asistente educativo simulado, y descubre tres láminas ilustradas.">
    <title>Orquídea · Asistente de fauna</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&amp;family=DM+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
    <style>
    :root {
    /* Píxeles de las capturas, medidos desde la esquina superior izquierda:
        álbum (13,143) y portada web (1670,189) y (660,631). */
    --marino:#01265a; --amarillo:#ffd200; --azul:#00319f;
    --papel:#fbf8ee; --tinta:#102b42; --hoja:#345b48; --secundario:#4a5c63;
    --borde:#d1d4c5; --claro:#e3edf8; --acento:#a23b1f;
    --titulos:"Barlow Condensed","Arial Narrow","Liberation Sans Narrow",sans-serif;
    --texto:"DM Sans",Arial,sans-serif; --editorial:Georgia,serif;
    --espera:1.35s;
    }
    *{box-sizing:border-box}
    body{margin:0;background:var(--marino);color:#fff;font:1rem/1.5 var(--texto)}
    button,input{font:inherit}a{color:inherit}button,a{touch-action:manipulation}
    :focus-visible{outline:3px solid var(--azul);outline-offset:3px}
    header :focus-visible,footer :focus-visible,.collection :focus-visible{outline-color:var(--amarillo)}
    .skip:not(:focus),.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .skip:focus{position:absolute;z-index:10;background:white;color:var(--tinta);padding:12px}
    .wrap{width:min(1160px,calc(100% - 32px));margin-inline:auto}
    .symbols{position:absolute;width:0;height:0;overflow:hidden}
    .icon{width:1.1em;height:1.1em;display:inline-block;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;vertical-align:-.14em}
    header{border-bottom:1px solid #ffffff3b}
    .bar,.brand,nav,.navlink,.eyebrow,.notice,.test,.section-head,.cardfoot,.source,.again,.search-btn,.edition{display:flex;align-items:center}
    .bar{justify-content:space-between;gap:16px;min-height:73px}
    .brand{gap:10px;text-decoration:none}.brand-mark{display:grid;place-items:center;width:40px;height:40px;border:1.5px solid var(--amarillo);border-radius:12px;color:var(--amarillo)}.brand-mark .icon{width:30px;height:30px;stroke-width:1.45}
    .brand strong{font:700 1.65rem/1 var(--editorial);letter-spacing:-1.4px}.brand small{display:block;color:#d2e0ed;font:600 .65rem/1.5 var(--texto);letter-spacing:.14em;text-transform:uppercase}
    nav{gap:clamp(14px,3vw,38px)}.navlink{gap:7px;font-size:.92rem;font-weight:600;text-decoration:none;padding:10px 0}.navlink:hover{text-decoration:underline;text-underline-offset:5px}
    nav .icon{color:var(--amarillo)}
    main{padding-block:clamp(19px,3vw,41px) 36px}
    .paper{color:var(--tinta);background:var(--papel);border-radius:15px;border:1px solid #fff8;overflow:hidden;box-shadow:0 12px 36px #001a3929;position:relative;scroll-margin-top:12px}
    .intro{display:grid;position:relative;isolation:isolate}
    .copy{z-index:1;min-width:0;padding:clamp(22px,4.1vw,60px)}
    .eyebrow{gap:9px;color:var(--hoja);font-size:.78rem;letter-spacing:.14em;font-weight:700;text-transform:uppercase}.eyebrow .icon{width:22px;height:22px}
    h1,h2,h3,p,figure{margin:0}
    h1{font:800 clamp(3rem,5.45vw,5.15rem)/1.02 var(--titulos);letter-spacing:-.035em;margin:12px 0 9px}```


    











