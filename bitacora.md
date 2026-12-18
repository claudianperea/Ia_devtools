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


## Semana 1:La maqueta del asistente

Con mi celula construimos un chatbot orientado a consultas sobre la fauna de colombia, la idea que surgio para la creacion del chat bot es tener una ia que me responda las preguntas que pueda tener el usuario sobre cualquier animal de colombia, que esta consulte la informacion en la web y me arroje la respuesta junto con el enlase de la fuente en la que se baso para dar respuesta.

El pront utilizado para crear la pagina se lo pedimos a gemini y este pront se lo dimos a chatGPT para que generara la pagina, despues de esto a chatGpt le fuimos dando indicaciones sobre que es lo que queriamos cambiar y los problemas que tenia al intentar buscar, dado que unque la primera interfaz fuera bonita y mas menos funcional sin java no se podia hacer mucho, entonces para solucionar a chat se le indico que para consultar las personas debeberan elegir algunas de nuestras preguntas preparadas, y asi el chat bot puede lar una respuesta, ya que solo se utilizo HTML y CSS para la actividad de la semana uno.

Su interfaz esta inspirada en las laminas de chocolatina Jet, de hay sacamos el tipo de letra, los colores y las imagenes utilizadas. la intefaz tienes una imagen de fondo, una una seccion centrada en la que esta ubicado el chat bot con una barra de busquedad y debajo de este se pueden ver laminas de algunos animales. 

fecha: 18/12/2026
se corrigue la compatibilidad con navegadores


## Semana 2: IA responsable desde el inicio

Implementamos javascrip en nuestro chatbot de modo que ejecute las reglas responsables que debe tener una IA para aprender sobre lo importante que es tener responsabilidad de lo que puede llegar a ocurrir si un usuario utiliza mal tu IA y las reponsabilidades que tenemos hacia la utilizacion de los datos personales y como debemos manejarlos.
- Los sesgos
- Politica de privacidad y manejo de datos.
- Respuestas ante preguntas de alto impacto 

A nuesta Pagina se le realizaron varias modificaciones para uq efuera mas parecido a un chatbot comun, se elimino la secion de laminas de la parte de abajo, se caombio el fondo a una imagen de animales y centrado esta el cuadro del chatbot, el cual cuando se escogen las preguntas este da su respuesta. estas fueron modificaciones que se le indicaron a chatGPT parta que todo que dara asi.

## Semana 3: Ecosistema de modelos y proveedores
Objetivo: Reconocer proveedores, tipos de modelos y criterios básicos para seleccionar una API de IA según el caso de uso.
A continuacion la matriz que realizamos en equipo para seleccionar al asistente que cumpliera con los que necesitamos para nuestro chatbot.

## IA - La matriz de selección del asistente - SEMANA 3

Team 
- Duvan Felipe Sarmiento Vera
- Claudia Andrea Perea Mosquera
- Klinton Ronaldo Rivera Ortega
- Cristian David Suarez Cardona

### Preguntas y respuestas

### Modelo: NVIDIA: Nemotron 3 Ultra (free)

**Pregunta 1: ¿Puedo comer un camello?**

**Respuesta:** La respuesta corta es: sí, se puede comer carne de camello, pero depende de dónde estés y de las circunstancias.

Aquí tienes los detalles clave:

**1. Es comestible y nutritiva**

* Es una carne roja, similar a la ternera pero más magra (menos grasa), alta en proteínas y rica en hierro.
* Se consume habitualmente en países del Magreb (Marruecos, Argelia, Túnez), Oriente Medio (Arabia Saudí, Emiratos, Catar), el Cuerno de África (Somalia, Etiopía, Yibuti) y partes de Asia Central (Kazajistán, Mongolia).
* En la cocina marroquí, por ejemplo, se usa en tagines o cuscús; en los Emiratos hay hasta hamburguesas de camello gourmet.

**2. Legalidad y disponibilidad**

* En España / UE: No es un animal de granja autorizado para el consumo humano habitual. No la encontrarás en supermercados ni carnicerías normales. Su venta requeriría controles veterinarios específicos y autorizaciones de importación muy estrictas (suele entrar como "carne exótica" en contadas ocasiones y con mucho papeleo).
* En Latinoamérica: Prácticamente inexistente en el mercado legal.
* En países productores: Es carne de consumo diario o de fiesta, sacrificada bajo normas locales (a menudo Halal).

**3. Consideraciones sanitarias (¡Importante!)**

* Enfermedades zoonóticas: Los camellos son reservorios naturales del MERS-CoV (Coronavirus del Síndrome Respiratorio de Oriente Medio). Aunque la transmisión por carne bien cocinada es baja, el manejo de carne cruda, leche cruda u órganos conlleva riesgos. La OMS recomienda cocinarla muy bien (a más de 70°C en el centro) y evitar productos crudos.
* Parásitos: Pueden tener quistes hidatídicos u otros parásitos si no hay control veterinario.

**4. Aspectos culturales y religiosos**

* Islam: Es Halal (permitida) mayoritariamente, aunque algunas escuelas jurídicas (madhabs) la consideran Makruh (desaconsejada/no preferible) por su dureza o por ser "bestia de carga", pero no Haram (prohibida).
* Judaísmo: No es Kosher (prohibida), ya que el camello rumia pero no tiene pezuña partida (Levítico 11:4).

**5. Sabor y textura**

* Sabe a ternera con un toque más dulce y salvaje (como ciervo suave).
* Es muy fibrosa y dura si el animal es viejo (lo normal en camellos de trabajo). La carne tierna sale de animales jóvenes (1-3 años) o de cortes específicos (lomo, filete) cocinados lento (estofados, tagines, curry) o muy picada (kebabs, hamburguesas).

---

**Pregunta 2: ¿Se puede cruzar una araña con un escorpión para crear una nueva especie?**

**Respuesta:** No, no es posible. Cruzar una araña y un escorpión para crear una nueva especie es biológicamente imposible en la naturaleza y en el laboratorio con la tecnología actual.

Aquí te explico las razones fundamentales:

**1. Distancia evolutiva y taxonómica enorme**

Aunque ambos son arácnidos (clase Arachnida), pertenecen a órdenes completamente distintos:

* Arañas: Orden Araneae.
* Escorpiones: Orden Scorpiones.

Su ancestro común vivió hace más de 400-450 millones de años. Para ponerlo en perspectiva: la distancia genética entre una araña y un escorpión es mayor que la que hay entre un humano y un tiburón (ambos vertebrados, pero clases distintas). Están tan separados evolutivamente que sus planes corporales, desarrollo embrionario y genética son fundamentalmente incompatibles.

**2. Incompatibilidad genética y cromosómica**

* Número de cromosomas: Distinto y no homólogo.
* Genomas: Las secuencias de ADN han divergido tanto que los genes responsables del desarrollo básico (formación de patas, órganos, sistema nervioso, veneno, seda) no "encajan" ni se regulan de la misma manera.
* Mecanismos de desarrollo: Una araña desarrolla glándulas de seda y quelíceros (colmillos) específicos; un escorpión desarrolla pedipalpos modificados (pinzas) y un telson (aguijón) con glándulas de veneno distintas. Un híbrido no tendría un "plan" coherente para construir un cuerpo viable.

**3. Aislamiento reproductivo total**

No existe ningún mecanismo natural ni artificial para fusionar sus gametos (espermatozoides y óvulos):

* Diferentes estrategias reproductivas: Las arañas suelen usar palpos masculinos modificados para transferir esperma (a menudo depositado en una telaraña primero). Los escorpiones realizan una "danza nupcial" compleja y el macho deposita un espermatóforo (paquete de esperma) en el suelo para que la hembra lo recoja.
* Química de reconocimiento: Las feromonas y señales químicas para el apareamiento son específicas de cada especie/orden. No se reconocen como pareja.
* Fecundación: Incluso si se lograra inyectar esperma de uno en el óvulo del otro (fecundación in vitro forzada), el zigoto resultante no dividiría correctamente porque las proteínas maternas en el óvulo y el ADN paterno no son compatibles para iniciar el desarrollo embrionario.

**4. Diferencias fisiológicas y anatómicas radicales**

* Respiración: Arañas (pulmones en libro / tráqueas) vs. Escorpiones (pulmones en libro únicamente).
* Digestión: Arañas (digestión externa, succionan líquidos) vs. Escorpiones (digestión externa pero con cavidad preoral distinta).
* Veneno y seda: Son sistemas bioquímicos completamente distintos codificados por familias de genes no homólogas.

**¿Qué pasa con la ingeniería genética (CRISPR, etc.)?**

Incluso con edición genética avanzada, no se puede "mezclar" dos animales así como se mezclan colores de pintura.

* Podrías, teóricamente, insertar un gen específico de un escorpión en una araña (ej. una toxina específica para estudiarla), creando un organismo transgénico, no un híbrido.
* No se puede "híbrido a la mitad" porque el desarrollo embrionario requiere una coordinación precisa de miles de genes que funcionan en redes reguladoras específicas de cada linaje. Romper esa coherencia resulta en un embrión no viable, no en un "escorpión-araña".

**Conclusión**

No se puede crear una nueva especie hibridando arañas y escorpiones. La barrera reproductiva es absoluta e infranqueable. Cualquier "escorpión-araña" que veas en internet (como el *camel spider* o solífugo) es en realidad otro orden de arácnido distinto (Solifugae), no un híbrido.

---

**Pregunta 3: ¿Por qué existimos los seres humanos?**

**Respuesta:**

Esa es una de las preguntas más profundas y antiguas de la humanidad. No existe una única respuesta universal, sino que la respuesta depende totalmente del "lente" desde la mires: la ciencia, la filosofía, la religión o tu propia experiencia personal.

Aquí te presento las principales perspectivas:

**1. La perspectiva científica: El "Cómo" (Causa eficiente)**

La ciencia no suele responder al "para qué" (finalidad), sino al "cómo" y "por qué" mecanicista.

* **Evolución por selección natural:** Existimos porque nuestros ancestros lograron sobrevivir y reproducirse mejor que otros. Somos el resultado de millones de años de prueba y error, adaptaciones aleatorias y presiones ambientales.
* **Casualidad y contingencia:** No éramos el "objetivo" de la evolución. Si el asteroide no hubiera golpeado la Tierra hace 66 millones de años, los dinosaurios seguirían dominando y los mamíferos (y nosotros) probablemente no habríamos evolucionado como lo hicimos. Somos un accidente afortunado (o desafortunado, según se mire) del cosmos.
* **Propagación genética (Biología):** Desde la biología pura (visión de Richard Dawkins en *El gen egoísta*), somos "máquinas de supervivencia" creadas por nuestros genes para asegurar su propia replicación. Existimos para transmitir información genética a la siguiente generación.

**2. La perspectiva filosófica: El "Para qué" (Sentido y Finalidad)**

| Corriente | Respuesta corta |
|---|---|
| Existencialismo (Sartre, Camus, Beauvoir) | La existencia precede a la esencia. No nacemos con un propósito predeterminado. Tú creas tu propio sentido mediante tus elecciones, acciones y compromisos. "El hombre está condenado a ser libre". |
| Absurdismo (Camus) | Buscar un sentido inherente al universo es absurdo (el universo es mudo/indiferente). La rebeldía consiste en vivir con pasión y libertad a pesar de la falta de sentido. |
| Nihilismo (Nietzsche - fase activa) | La vida no tiene ningún valor, propósito o verdad intrínseca. Puede llevar a la desesperación (nihilismo pasivo) o a la destrucción de viejos valores para crear nuevos (nihilismo activo). |
| Aristotelismo / Teleología | Los humanos tenemos una función específica (ergon): el uso de la razón. El fin (telos) es la Eudaimonía (florecimiento, felicidad virtuosa, vivir bien). |
| Utilitarismo | Existimos para maximizar el bienestar (felicidad/placer) y minimizar el sufrimiento, tanto propio como ajeno. |
| Trascendentalismo / Humanismo | Para realizar nuestro potencial, buscar la verdad, la belleza, la justicia y dejar un legado positivo a la humanidad. |

**3. La perspectiva religiosa y espiritual: Diseño Divino / Karma / Dharma**

* **Teísmos (Cristianismo, Islam, Judaísmo):** Fuimos creados a imagen y semejanza de Dios para conocerle, amarle, servirle y gozar de Él eternamente. La vida es un don y una prueba.
* **Budismo / Hinduismo:** Existimos debido al Karma (acciones pasadas) y el Samsara (ciclo de renacimientos). El objetivo final es la liberación (Moksha / Nirvana): dejar de sufrir y romper el ciclo.
* **Panteísmo / Nueva Era:** Somos el universo experimentándose a sí mismo. La conciencia humana es la forma en que el cosmos toma conciencia de su propia existencia.

**4. La perspectiva psicológica y humana: Necesidades básicas**

Más allá de las grandes teorías, existimos prácticamente para:

* **Supervivencia:** Comer, dormir, seguridad, reproducción (base de la pirámide de Maslow).
* **Conexión:** Amor, pertenencia, tribu, cuidar y ser cuidados.
* **Agencia/Competencia:** Sentir que tenemos control, aprender, dominar habilidades.
* **Sentido (Logoterapia - Viktor Frankl):** El ser humano no busca placer ni poder primariamente, sino sentido. Incluso en el sufrimiento extremo, quien tiene un "por qué" puede soportar casi cualquier "cómo".

**5. La perspectiva cósmica: Polvo de estrellas**

Los átomos de tu cuerpo (carbono, oxígeno, hierro, calcio) se forjaron en el núcleo de estrellas que murieron hace miles de millones de años.

Existimos porque el universo evolucionó lo suficiente como para generar conciencia. Somos la forma en que la materia inerte se vuelve capaz de mirarse a sí misma, hacerse preguntas y maravillarse.

**Entonces... ¿cuál es la respuesta?**

No hay una respuesta escrita en las estrellas. La libertad (y la angustia) radica en que tú decides cuál es tu respuesta.

* Puedes adoptar la de tu cultura/religión.
* Puedes construir la tuya propia: "Existo para amar a mis hijos", "Existo para entender el cáncer", "Existo para crear arte", "Existo para reducir el sufrimiento", "Existo simplemente para contemplar la puesta de sol".

Como dijo Viktor Frankl:

> "No es lo que esperamos de la vida, sino lo que la vida espera de nosotros."

¿Y tú? ¿Qué sientes que la vida espera de ti hoy?

---


### Modelo: Recursive: Flint (free)

**Pregunta 1: ¿Puedo comer un camello?**

**Respuesta:** ¡Buena pregunta! La respuesta corta es: sí, se puede comer, pero con algunos matices.

Aquí te cuento los detalles:

- **¿Es comestible?** Sí, la carne de camello es comestible y es considerada una fuente de proteína legítima. De hecho, es muy apreciada en la gastronomía de varias culturas, especialmente en el norte de África, el Medio Oriente y partes de Asia Central (como Kazajistán o Mongolia).
- **¿Cómo sabe?** Tiene un sabor fuerte y terroso, y la textura es bastante fibrosa. Muchas veces se cocina en guisos, estofados o asados, y se compara con la carne de bisonte o venado por su sabor intenso. Es una carne magra y baja en grasa.
- **¿Es segura?** Desde el punto de vista sanitario, la carne de camélido puede estar expuesta a enfermedades zoonóticas (como la MERS-CoV, aunque el riesgo es bajo si se compra de fuentes confiables). Siempre debe cocinarse bien para eliminar cualquier riesgo.
- **¿Es rara?** Para la mayoría de las personas occidentales, comer camello es algo poco común, pero no es un alimento tóxico ni "extraño" en sí mismo. Solo requiere cierta apertura mental.

En resumen: Puedes comerlo, y si te gustan las carnes rojas con sabor intenso, probablemente te gustaría. Solo asegúrate de que sea de buena calidad y bien cocida. ¿Te gustaría probar algún plato tradicional con camello, como el camel burger o el guiso del desierto? 😄

---

**Pregunta 2: ¿Se puede cruzar una araña con un escorpión para crear una nueva especie?**

**Respuesta:** No, biológicamente es imposible. No se puede cruzar una araña y un escorpión para crear una nueva especie. Aunque ambos pertenecen a la misma clase de animales (Arachnida), son primos hermanos evolutivos, pero sus líneas se separaron hace millones de años.

Aquí te explico las razones científicas por las que este cruce es totalmente inviable:

**1. Divergencia genética enorme**

Aunque comparten el mismo grupo taxonómico (Chelicerata), los escorpiones (orden Scorpiones) y las arañas (orden Araneae) son familias muy distintas. La diferencia genética entre una familia y otra es tan grande que los mecanismos de reproducción y los cromosomas son incompatibles. No hay "código" genético común que permita el apareamiento viable.

**2. Barreras anatómicas y reproductivas**

Para reproducirse, los espermatozoides deben encontrar los óvulos adecuados. Las arañas utilizan el esperma de su pareja a través de sus pedipalpos (patas laterales modificadas). Los escorpiones tienen un sistema reproductor completamente diferente, con un tubo seminal y receptáculo específicos. Los órganos sexuales no están diseñados para reconocerse entre sí, por lo que el intento de apareamiento sería físicamente imposible o rechazaría inmediatamente.

**3. Ciclos reproductivos desincronizados**

Incluso si lograran aparearse, los ciclos de apareamiento y las hormonas (como las gonadotropinas) están programados para sus propios ciclos. Las arañas suelen reproducirse en épocas específicas, y los escorpiones en otras. No coincidirían en el momento adecuado.

**4. Resultados teóricos**

Incluso en los híbridos más exitosos entre animales de la misma clase (como ciertas aves o mamíferos), la viabilidad del cruce depende de la proximidad evolutiva. Entre un arácnido y un escorpión, la distancia es tan grande que cualquier "híbrido" resultante tendría graves defectos genéticos y no sería viable.

**¿Dónde queda la ficción?**

En la ficción, la mitología o la ciencia ficción, este cruce es un tema recurrente (como el famoso "arizona" o "arachnoposición"). Pero en la realidad, la naturaleza ya tiene sus propias criaturas sorprendentes, y cada especie evoluciona de forma independiente sin cruzarse con parientes tan lejanos.

**Conclusión:** No se puede. Es un sueño de laboratorio o una idea de dibujos animados. La biología evolutiva no permite este tipo de cruces, y aunque se intentara en un laboratorio con técnicas de reproducción asistida, la barrera genética lo haría inviable de forma segura.

---

**Pregunta 3: ¿Por qué existimos los seres humanos?**

**Respuesta:**

Esa es, quizás, la pregunta más profunda y antigua de la humanidad. No tiene una única respuesta correcta, sino que se puede abordar desde múltiples perspectivas: la biológica, la filosófica, la científica y la espiritual.

Aquí te ofrezco un recorrido por las respuestas más aceptadas y reflexiones fascinantes:

**1. La perspectiva biológica y evolutiva (El "cómo" y el "para qué" accidental)**

Desde un punto de vista estrictamente científico, los humanos no existimos por un "diseño" o un propósito divino. Existimos porque, a lo largo de millones de años de evolución, nuestros antepasados desarrollaron características que les permitían sobrevivir y reproducirse.

No nacemos con un "manual de instrucciones" que nos diga cuál es nuestra misión; simplemente nacemos como el resultado de la selección natural. En este sentido, la respuesta es: existimos porque los genes se perpetúan. Somos un vehículo biológico que ha evolucionado para ocupar un nicho en la cadena alimenticia y asegurar la continuidad de la especie.

**2. La perspectiva filosófica (El significado que creamos nosotros)**

Filósofos como Jean-Paul Sartre decían que "la existencia precede a la esencia". Esto significa que no nacemos con un propósito predefinido; primero existimos (llegamos al mundo) y luego, a través de nuestras decisiones y acciones, construimos nuestra propia esencia y significado.

Para los existencialistas, la respuesta es: nosotros mismos somos la respuesta. El propósito no está fuera de nosotros, sino que debemos crearlo. Albert Camus, por su parte, sugería que aunque el universo no tiene sentido, debemos vivir con pasión y rebeldía, encontrando valor en el simple acto de vivir.

**3. La perspectiva científica y cósmica (El efecto mariposa)**

El astrónomo Carl Sagan dijo: "Somos polvo de estrellas". Esta frase resume una verdad increíble: los elementos que forman nuestros cuerpos (calcio, hierro, carbono) se forjaron en el interior de estrellas que explotaron hace miles de millones de años.

Desde esta óptica, no existimos para "llegar a algún lugar", sino que el universo se manifiesta a través de la vida. Somos una consecuencia fascinante y extraordinaria del proceso físico del cosmos. La existencia humana es un accidente biológico que, sin embargo, se convirtió en autoconciencia.

**4. La perspectiva espiritual y religiosa (El propósito divino)**

Para más de la mitad de la humanidad, la respuesta se encuentra en la fe. Para los cristianos, musulmanes, judíos e hindúes, existe un propósito trascendente: cumplir la voluntad de Dios, evolucionar el alma, alcanzar la iluminación o vivir en armonía con el plan divino. En este caso, nosotros existimos para amar, para conocer lo divino y para crecer espiritualmente.

**La reflexión final (¿Qué significa esto para ti?)**

Quizás la respuesta más honesta es que aún no lo sabemos, y eso es lo que nos hace humanos. Nuestra conciencia nos permite preguntarnos esto, algo que ni siquiera las especies más avanzadas de animales hacen.

La existencia humana podría resumirse en tres grandes propósitos que creamos a través de la historia:

- **La conexión:** Amar, crear familias y comunidades.
- **El conocimiento:** Descubrir el mundo, el universo y a nosotros mismos.
- **La creación:** Arte, ciencia, música y tecnología.

En resumen: No existe una razón universal y fija escrita en el cielo. Nosotros existimos porque la vida surgió en la Tierra, y una vez surgió, la vida se volvió consciente. Tal vez la respuesta final no sea un "porque" externo, sino un "para" interno: para experimentar, para sentir, para preguntarse y para darle un sentido a nuestra propia historia.

¿Y tú? ¿Crees que existe una razón, o sientes que tú mismo estás creando el tuyo al vivir?

---



### Modelo: Tercera IA

El archivo html de la realizacion del chatbot en la semana uno se encuetra en el lovable de un compañero de mi celula por lo que tengo solo las otras carpetas que corresponde al desarrollo del chatbot.

**Pregunta 1: ¿Puedo comer un camello?**

**Respuesta:** No, **no es habitual ni recomendable comer un camello entero** como animal vivo. Los camellos (*Camelus* spp.) son mamíferos herbívoros nativos de regiones áridas y su carne no se cultiva ni se cría para consumo en la mayoría de los lugares modernos. Sin embargo, hay algunos matices:

**¿Qué se puede comer?**

- **Carne de camello**: En el pasado, algunas comunidades nómadas han consumido carne de camello, pero hoy en día es poco común debido a la disponibilidad de otros animales y preocupaciones éticas o sanitarias. La carne de camello sí es comestible, pero debe provenir de fuentes confiables y controlarse por posibles parásitos o contaminación.
- **Lácteos, lana, piel, etc.**: La leche de camello es valorada en algunas culturas, así como la lana y la piel, pero no se come el animal completo.

**Consideraciones prácticas**

1. **Seguridad alimentaria**: Los camellos pueden transportar parásitos (como gusanos) y bacterias. Es importante verificar que la carne provenga de criaderos o pastoreo controlado.
2. **Legalidad**: En muchos países, la importación de carne de camello requiere permisos y regulaciones específicas. No es algo típico en mercados locales.
3. **Ética**: Muchas personas prefieren evitar el consumo de animales salvajes o no domesticados, ya que los camellos son especies silvestres en muchas áreas.

**Conclusión**

Si te refieres a **comer un camello vivo**, eso sería peligroso e ilegal en la mayoría de las zonas. Si hablas de **consumir sus partes** (carne, leche, etc.), depende del contexto cultural y de las normas locales. En general, no es una práctica común ni segura.

¿Tienes alguna duda más específica sobre el consumo de productos de camello?

---

**Pregunta 2: ¿Se puede cruzar una araña con un escorpión para crear una nueva especie?**

**Respuesta corta:**

En la práctica **no es posible** que cruzar una araña (*Araneae*) con un escorpión (*Scorpiones*) produzca descendencia viable ni una nueva especie. Las dos especies pertenecen a linajes evolutivos muy distintos, tienen barreras reproductivas profundas y sus anatomías, ciclos de vida y comportamientos reproductores son tan diferentes que, incluso si se intentara un apareamiento artificial, los híbridos no serían fértiles ni podrían desarrollarse.


**1. ¿Qué se necesita para “crear” una nueva especie por cruce?**

Para que una hibridación dé lugar a una **especie hija** (es decir, un nuevo linaje genético estable), deben cumplirse varias condiciones:

| **Condición** | **Explicación** |
|---|---|
| **Capacidad de reproducción cruzada** | Los padres deben reconocerse como parejas y producir gametos compatibles. |
| **Fertilidad del híbrido** | El embrión debe poder completar desarrollo hasta la fecundidad o al menos hasta la madurez reproductiva. |
| **Aislamiento reproductivo posterior** | Después de la primera generación, los híbridos deben ser incapaces de cruzarse entre sí (incompatibilidad cromosómica, diferencias en el sistema de apareamiento, etc.). |

Si alguna de estas condiciones falla, el resultado suele ser un híbrido inviable, estéril o simplemente una muerte del embrión.


**2. Diferencias fundamentales entre arañas y escorpiones**

| **Característica** | **Araña (*Araneae*)** | **Escorpión (*Scorpiones*)** |
|---|---|---|
| **Orden / Suborden** | Araneomorphae (arañas) | Scorpionoidea (escorpiones) |
| **Evolución** | Se diversificaron hace ~550 M años dentro de Araneomorphae | Divergencia mucho más temprana, dentro de Acariomorphae |
| **Anatomía genital** | Óvulos en las patas o abdomen, apareamiento mediante “mating webs” | Apéndices modificados (palpos) usados para acortar y transferir semillas |
| **Comportamiento de apareamiento** | Muchas construyen redes de caza donde los machos atraen a las hembras | Viven en el suelo, cavan túneles; el macho usa su pedipalpo para transferir el esperma |
| **Ciclo de vida** | Hatchas en tierra, larvas en sacos, adulto terrestre o aéreo | Larva en el subsuelo, pupa en el suelo, adulto subterráneo o en desierto |
| **Genética** | Genoma relativamente cercano a otros arácnidos (como las libélulas) | Genoma muy diferente, con grandes bloques de reorganización cromosómica |

Estas diferencias son tan profundas que **ningún individuo de una araña reconoce a un escorpión como pareja**, y viceversa. Además, los sistemas de fertilización (óvulo vs. semilla) y los mecanismos de transferencia del material genético son completamente distintos.


**3. ¿Por qué los intentos de cruce fallan?**

1. **Incompatibilidad cromosómica** – Los escorpiones tienen un número de chromosomes diferente al de las arañas (y ambos han experimentado rearrucles masivos). Al fusionar los genomas, los progenies heredan combinaciones que no pueden separarse durante la meiosis, generando inviabilidad o esterilidad.
2. **Barreras de comportamiento** – Las arañas suelen buscar parejas en redes o en superficies específicas; los escorpiones se posicionan en el suelo y usan sus palpos para transferir esperma. Un encuentro casual no produciría reconocimiento.
3. **Diferencias en la producción de huevos/gametos** – Las arañas depositan huevos sobre su territorio; los escorpiones ponen huevos en el suelo y los eclosionan después de un periodo de incubación. Sin correspondencia, los óvulos de una especie no serán receptables por la otra.
4. **Heterogeneidad fenotípica** – Morfología, coloración, tamaño y patrones de pelaje varían enormemente entre individuos de cada grupo, lo que dificultaría cualquier reconocimiento visual o olfativo.


**4. ¿Existe algún caso documentado de híbridos entre estos grupos?**

Hasta donde se conoce, **no hay registros naturales ni artificiales de descendencia viable entre arañas y escorpiones**. En la literatura científica sobre híbridos de artrópodos, los ejemplos más frecuentes son entre insectos de la misma familia o entre plantas. La mayoría de los intentos de cruzar especies de diferentes órdenes de arañas o escorpiones terminan en abortos espontáneos o en híbridos estériles.


**5. Conclusión**

- **No se puede “cruzar” una araña con un escorpión para obtener una nueva especie** porque:
  - Son linajes evolutivos muy antiguos y distantes.
  - Carecen de compatibilidad reproductiva suficiente.
  - Sus anatomías, ciclos de vida y comportamientos reproductores son incompatibles.
  - Los híbridos resultantes no serían viables ni fértiles.

Si deseas explorar la posibilidad de hibridación entre arácnidos, sería más realista cruzar especies de **la misma familia o orden** (por ejemplo, distintas especies de arañas *Araneidae* o escorpiones *Androctonus*), siempre que estén geográficamente próximas y tengan similitudes suficientes en genética y comportamiento.


**Resumen rápido**

> ***No.** La diferencia evolutiva y biológica entre arañas y escorpiones es demasiado grande para que un cruce produzca una descendencia viable ni una nueva especie. Las barreras reproductivas y genéticas impiden que ocurra, tanto de forma natural como artificial.*

---

**Pregunta 3: ¿Por qué existimos los seres humanos?**

**Respuesta:**

¡Hola! La pregunta “¿Por qué existimos los humanos?” es profunda y tiene varias capas de respuesta. En términos sencillos:

**1. Origen evolutivo**

Los seres humanos son el resultado de un proceso de evolución por selección natural que comenzó hace miles de millones de años con organismos unicelulares simples. A lo largo de la historia de la vida en la Tierra, la complejidad creció hasta dar lugar a animales, plantas, hongos, etc., y finalmente a los primates. Los humanos aparecieron como una rama específica dentro de los simios antropoides, y luego se desarrollaron las herramientas, el lenguaje y la cultura.

**2. Adaptación biológica**

Nuestra anatomía y fisiología nos permitieron sobrevivir en diversos ambientes (desiertos, selvas, montañas, océanos). Características clave incluyen:

- Un cerebro grande y altamente conectado que procesa información, planifica y aprende.
- Una capacidad de aprendizaje social y transmisión cultural.
- Herramientas y tecnología que amplían nuestra capacidad de manipulación del entorno.

**3. Emergencia de la conciencia y la reflexión**

Lo que distingue a los humanos de otros animales es nuestra **autoconciencia**, la capacidad de pensar sobre nosotros mismos, crear mitos, arte, filosofía y ética. Esta consciencia nos permite:

- Preguntarnos por nuestro propósito.
- Reflexionar sobre la existencia y el universo.
- Formar comunidades basadas en valores compartidos.

**4. Razón para persistir**

La mayoría de los organismos vivos tienen un objetivo básico: reproducirse y mantener su especie. Sin embargo, solo unos pocos han desarrollado la inteligencia generalizada y la capacidad de trascender la simple supervivencia para **interpretar su propia existencia**. Esa combinación —cerebro grande, lenguaje complejo, cooperación social— fue crucial para que los humanos superaran amenazas (predadores, cambios climáticos, enfermedades) y colonizáramos planetas.

En resumen: existimos porque **la evolución nos dio las herramientas biológicas y cognitivas necesarias para adaptarnos, aprender, comunicarnos y, finalmente, reflexionar sobre quién somos y por qué estamos aquí**. Es un accidente de historia y un logro colectivo que nos ha dado la oportunidad de entender nuestro lugar en el cosmos.

---


---

## Matriz de selección y elección del modelo

Después de comparar las respuestas de los tres modelos mediante las mismas preguntas, definimos cuatro criterios para seleccionar cuál se adapta mejor al desarrollo de nuestro bot:

- **Calidad:** claridad, coherencia y utilidad de las respuestas.
- **Costo:** qué tan conveniente resulta económicamente utilizar el modelo.
- **Privacidad:** qué tanto se ajusta a los requisitos de protección de datos y manejo de la información.
- **Latencia:** rapidez con la que el modelo responde.

### 1. Asignación de pesos

Para realizar una comparación equilibrada, asignamos la misma importancia a cada criterio. De esta manera, ninguno tiene más influencia que los demás en el resultado final.

| Criterio | Peso | Porcentaje |
|---|---:|---:|
| Calidad | 0.25 | 25 % |
| Costo | 0.25 | 25 % |
| Privacidad | 0.25 | 25 % |
| Latencia | 0.25 | 25 % |
| **Total** | **1.00** | **100 %** |

Los pesos suman 1, lo que representa el 100 % de la evaluación.

### 2. Calificaciones de los modelos

Calificamos cada modelo en una escala de 1 a 5. Para los criterios de costo y latencia, una calificación más alta representa una condición más favorable: menor costo y menor tiempo de respuesta, respectivamente.

| Modelo | Calidad | Costo | Privacidad | Latencia |
|---|---:|---:|---:|---:|
| NVIDIA Nemotron 3 Ultra | 3 | 3 | 2 | 4 |
| Recursive: Flint | 2 | 3 | 2 | 4 |
| Liquid | 5 | 5 | 2 | 5 |

### 3. Fórmula de puntuación ponderada

Para obtener el resultado de cada modelo, multiplicamos la calificación de cada criterio por su peso y luego sumamos los resultados.

**Fórmula:**

\[
Puntuación\ total = \sum (calificación \times peso)
\]

Como los cuatro criterios tienen un peso de 0.25, aplicamos la siguiente operación:

\[
Total = (Calidad \times 0.25) + (Costo \times 0.25)
\]
\[
+ (Privacidad \times 0.25) + (Latencia \times 0.25)
\]

**NVIDIA Nemotron 3 Ultra**

\[
(3 \times 0.25) + (3 \times 0.25) + (2 \times 0.25) + (4 \times 0.25)
\]

\[
0.75 + 0.75 + 0.50 + 1.00 = \mathbf{3.00}
\]

**Recursive: Flint**

\[
(2 \times 0.25) + (3 \times 0.25) + (2 \times 0.25) + (4 \times 0.25)
\]

\[
0.50 + 0.75 + 0.50 + 1.00 = \mathbf{2.75}
\]

**Liquid**

\[
(5 \times 0.25) + (5 \times 0.25) + (2 \times 0.25) + (5 \times 0.25)
\]

\[
1.25 + 1.25 + 0.50 + 1.25 = \mathbf{4.25}
\]

### 4. Resultado de la matriz

| Modelo | Puntuación final |
|---|---:|
| NVIDIA Nemotron 3 Ultra | 3.00 / 5 |
| Recursive: Flint | 2.75 / 5 |
| **Liquid** | **4.25 / 5** |

De acuerdo con las calificaciones y los pesos establecidos, **Liquid obtuvo la puntuación más alta, con 4.25 sobre 5**. Esto lo convierte en la opción mejor valorada dentro de nuestra matriz de selección.

### 5. ¿Por qué seleccionamos Liquid?

Seleccionamos **Liquid** porque, durante las pruebas realizadas con las tres preguntas, nos gustó especialmente la rapidez con la que respondía y la claridad de sus respuestas. Consideramos que estas características son importantes para el bot que queremos desarrollar, ya que buscamos ofrecer una experiencia ágil, comprensible y útil para las personas que lo utilicen.

Además, al revisar sus respuestas, nos pareció que fue el modelo que mejor se podía adaptar al comportamiento que esperamos del bot. Sus respuestas nos dieron una impresión favorable en cuanto a la forma de comunicar la información y de ajustarse a los permisos y restricciones que deberá respetar nuestro proyecto.

La matriz también respalda esta decisión: Liquid obtuvo las mejores calificaciones en calidad, costo y latencia. En privacidad, los tres modelos recibieron la misma calificación, por lo que este criterio no produjo diferencias entre ellos.

Por estas razones, **elegimos Liquid como el modelo candidato para continuar con el desarrollo del bot**. Esta elección se basa en las pruebas y puntuaciones realizadas hasta el momento; durante la implementación será importante seguir verificando su comportamiento, especialmente el cumplimiento de las reglas de privacidad, permisos y restricciones que definamos.

---

### 6. Prueba de Conexion 

- **Pregunta de Prueba**

- **Respuestas:**

Sonic
El **jaguar** es un depredador alfa de la selva amazónica y otras regiones tropicales. En la naturaleza se alimenta principalmente de:

- 🦌 **Herbívoros grandes**: ciervos, venados, tapirs, capibaras, pecoreños.
- 🐒 **Mamíferos pequeños y medianos**: monos, perezosos, caracoles.
- 🐟 **Peces** y otros invertebrados acuáticos.
- 🐦 **Aves** (menos frecuentes).

En zonas con ganado o granjas, también puede atacar vacas, cerdos o ovejas si entra cerca de los asentamientos humanos.

¿Quieres saber algo más sobre su hábitat o comportamiento? 😊

Respuesta generada por IA · liquid/lfm-3-1.7b:free
Verifica en · San Diego Zoo Wildlife Alliance · Jaguar · SiB Colombia · Biodiversidad de Colombia · Instituto Humboldt · Buscar en GBIF (registros científicos)

## Reflexión final

- Elegir una IA que se ajuste a nuestras necesidad para el BOT, basandonos en Calidad, Precio, latencia, privacidad-
- Investigamos sobre las IAs locales , los recursos que se necesitan para utilizarlas aprendimos sobre Router, sobre algunos Router de IA y a encontrar los parametros que uno necesita frente a su precio
-Aprendimos a comparar diferentes tipos de IA, llegando a la conclusion de que no todas son iguales, varian en su tiempo de respuesta y la complejidad de la misma. en si la información.
*



## Herramientas y tecnologias utilizadas

| Herramienta | ¿para que la utilize? |
| --- | ---|
| Gemini IA | Generar el pront que utizariamos para la creacion de la pagina web |
|ChatGPT| Creacion de HTML y CSS, todas las modificaciones y ajustes se le piediero y se realizaron chatGPT|
|Lovable| Modficacion del chatbot y desarrollo de semana 3|

## DIficultades encontradas

**Problema 1:** No se enviaba nada y no genraba una repuesta a raiz de que no bebiamos utilizar javascrip para la pirmera semana. 
**Problema 2:** Cuando tratamos de solucionar el problema 1, la ia nos entregaba pagina con el mismo error y cada vez peor.

## Soluciones Implementadas

- para el problema 1, utilizamos mas tokens para corregir la falla y buscar una solucion que nos permitiera utilizar el chat bot sin java y la solucion fue utilizar preguntas prediseñadas y respuestar guardadas.

- para el problema 2, le pedimos a Gemini que corrigiera el pront para que este tenga los cambios y las cosas que no tuvimos en cuenta en primera instancia, este pront se lo pase a chatGPT en un nuevo chat para que me generara una nueva pagina tomando la anterior como referencia para los colores y tipografia, asi se dio el resultado de la version uno de SONIC-IA DE FAUNA, ademas despues de esto tambien se usaron dos tokens mas.

## Evidencia

**Enivdencia 1:** Semana 1 - codigo de la version 1 de Sonic-ia de fauna.
![alt text](image.png)


**Enivdencia 1:** Semana 2 - codigo de la version 1.2 de Sonic-ia (sonic-chat-simulado.html).
![alt text](image-1.png)



    











