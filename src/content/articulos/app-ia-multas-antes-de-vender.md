---
title: "Tu app hecha con IA puede recibir una multa antes de vender nada"
description: "Cookies que se cargan antes de aceptar, newsletters sin permiso, fuentes de Google, textos legales, chatbots, menores y suscripciones. Lo que hay que revisar antes de subir una app hecha con vibe coding, con un prompt para que tu agente lo haga por ti."
date: 2026-12-14
category: dev
tags: ["vibe coding", "RGPD", "LSSI", "cookies", "AEPD", "agentes"]
featured: true
---

Haces una app con vibe coding, funciona, tiene visitas y todavía no ha vendido nada. Es fácil pensar que nadie se va a fijar en ella. Pero las normas de privacidad y de comercio electrónico no esperan a que factures: se aplican desde la primera visita. Y el agente que te ha escrito el código no tiene en cuenta la ley si no se lo pides.

Este artículo es la guía que prometí en el reel. Primero va un prompt para que tu agente de código revise todo el proyecto. Después, cada punto explicado en corto, con los casos reales que lo respaldan.

Una aclaración antes de empezar: no soy abogado. Esto es lo que he leído en las resoluciones y en las leyes, explicado para quien programa. Si tu app trata datos sensibles o mueve dinero, que un profesional revise el resultado.

## 1. El prompt para tu agente de código

Cópialo tal cual en Claude Code, Codex, Cursor o el agente que uses, con el proyecto abierto. Está pensado para que primero te entregue un informe y no toque nada hasta que se lo confirmes.

```text
Actúa como revisor técnico de cumplimiento legal de esta web/app. Va dirigida a
usuarios de España y de la UE (RGPD, LOPDGDD, LSSI, ley de consumidores y
Reglamento de IA). No cambies nada todavía: primero quiero un informe.

1. Peticiones a terceros. Lista todos los recursos externos que carga la app
   (scripts, hojas de estilo, fuentes, iframes, imágenes, píxeles, SDK de
   analítica, chats, mapas, vídeos, CDN), con archivo y línea. Si puedes,
   arranca la app en local y registra las peticiones de red de la primera
   visita sin tocar el banner de cookies.
2. Cookies y almacenamiento. Qué cookies, localStorage, sessionStorage o
   IndexedDB se escriben, quién las escribe y para qué. Separa las técnicas
   (sesión, carrito, seguridad) de las demás (analítica, publicidad,
   grabación de sesiones, personalización).
3. Consentimiento. Comprueba que nada que no sea técnico se carga ni se
   escribe antes de que el usuario acepte; que hay un botón de rechazar igual
   de visible que el de aceptar; que si rechaza no se carga nada; que puede
   cambiar de opinión más tarde desde un enlace fijo; y que la elección se
   guarda.
4. Recursos que envían la IP a otros servidores: Google Fonts, iconos o
   librerías por CDN, Google Maps, YouTube y otros embeds. Propón alojarlos
   en nuestro servidor o cargarlos solo cuando el usuario haga clic.
5. Formularios: newsletter, registro, contacto y pago. ¿Hay una casilla de
   publicidad aparte, sin marcar por defecto? ¿Se usa el email de un pedido o
   de un registro para mandar publicidad? ¿Cada email comercial lleva un
   enlace de baja que funcione? ¿Hay doble confirmación del alta?
6. Textos legales. ¿Existen aviso legal (titular, NIF, dirección, email),
   política de privacidad (responsable, finalidades, base legal, plazos,
   destinatarios, transferencias fuera de la UE, derechos) y política de
   cookies? ¿Están enlazados en todas las páginas y junto a cada formulario?
   No redactes textos definitivos: marca lo que falta.
7. Datos que salen hacia proveedores de IA u otras APIs (OpenAI, Anthropic,
   Google, etc.): qué datos personales se envían, si se pueden reducir o
   anonimizar, y si la política de privacidad lo cuenta.
8. IA de cara al usuario: si hay un chatbot, ¿se le dice al usuario que habla
   con una IA? Si se genera imagen, audio o vídeo, ¿se marca como artificial?
9. Menores: ¿puede registrarse alguien de menos de 14 años? ¿Hay control de
   edad o consentimiento de los padres?
10. Pagos y suscripciones: información del derecho de desistimiento de 14
    días, consentimiento expreso si es contenido digital, baja por la misma
    vía que el alta, aviso antes de cada renovación, precio final claro.
11. Seguridad de los datos: claves o secretos en el frontend o en el repo,
    reglas de acceso de la base de datos (RLS en Supabase, reglas de
    Firebase), endpoints sin autenticación, contraseñas sin hash, logs con
    datos personales, HTTPS.

Formato: una tabla por apartado con hallazgo, archivo:línea, riesgo
(alto/medio/bajo) y arreglo propuesto. Al final, separa lo que puedes
arreglar tú en el código de lo que necesita revisar una persona o un
abogado. No apliques ningún cambio hasta que te lo confirme.
```

Cuando tengas el informe, pide los arreglos de uno en uno y revisa cada cambio. Y vuelve a pasar el prompt cada vez que añadas una librería, un formulario o una integración nueva.

## 2. Por qué da igual que no vendas

Las infracciones de las que habla este artículo no dependen de cuánto factures. La LSSI castiga cargar cookies sin permiso o mandar publicidad no pedida, lo hagas desde una multinacional o desde un proyecto de fin de semana. El RGPD se aplica en cuanto tratas datos de una persona, y una IP o un email ya lo son.

Lo que sí cambia con el tamaño es el importe. La LSSI gradúa las multas según varios criterios, entre ellos la intencionalidad, el tiempo que dura la infracción, la reincidencia, el beneficio obtenido y el volumen de facturación afectado. Así que no vender no te libra de la sanción, pero puede pesar a la hora de fijar la cantidad.

## 3. Analítica y cookies que se cargan antes de aceptar

Es el fallo más común en las apps hechas con IA. Le pides "añade Google Analytics" y el agente pega el script en el `<head>`. Desde ese momento, cada visitante manda datos a Google antes de haber visto tu banner de cookies, aunque luego pulse rechazar.

La AEPD multó por esto a EDA TV Consulting, la empresa detrás de una web de noticias. En su resolución (PS/00444/2024) dice que, en la primera visita y antes de aceptar o rechazar las cookies, ya se instalaban las de seguimiento de Google Analytics. Y que seguían instalándose aunque el usuario las rechazara. La sanción fue de 2.000 euros, que se quedaron en 1.200 por reconocer los hechos y pagar pronto.

Lo que dice la ley (artículo 22.2 de la LSSI) es que solo puedes guardar o leer información en el dispositivo del usuario si ha dado su consentimiento después de recibir información clara. La excepción son las cookies técnicas, las imprescindibles para que funcione lo que el usuario ha pedido. Una infracción leve llega a 30.000 euros, y la reincidencia puede convertirla en grave, de 30.001 a 150.000.

Qué revisar:

- Que ningún script de analítica, publicidad, grabación de sesiones (Hotjar, Clarity y similares), píxel o chat de terceros se cargue antes del consentimiento.
- Que el banner tenga un botón de rechazar igual de fácil que el de aceptar. Es lo que exige la guía de cookies de la AEPD desde enero de 2024. Un "Aceptar" grande y un "Configurar" escondido no vale.
- Que rechazar funcione de verdad: comprueba en la pestaña Red del navegador que no sale ninguna petición a esos servicios.
- Que el usuario pueda retirar el consentimiento después, con un enlace fijo en el pie de página.

## 4. Newsletter y emails de publicidad

La AEPD multó con 20.000 euros a Nude Project, la marca de ropa (PS/00110/2024). Un cliente había dejado su email para recibir el ticket de una compra y después recibió tres correos de publicidad que no había pedido. Cada correo incluía su enlace para darse de baja, y aun así hubo multa.

El artículo 21 de la LSSI prohíbe mandar publicidad por email si el destinatario no la ha pedido o autorizado expresamente antes. El enlace de baja es obligatorio, pero no sustituye al permiso. Hay una excepción para clientes que ya te han comprado: puedes enviarles publicidad de productos parecidos si se lo dijiste al recoger su email, les diste la opción de negarse en ese momento y se la das en cada envío.

Qué revisar:

- Una casilla de publicidad aparte, sin marcar por defecto. No vale meterla dentro de "acepto los términos".
- No usar los emails del registro, de los pedidos o del formulario de contacto para la newsletter, salvo la excepción de arriba bien aplicada.
- Doble confirmación del alta (el email con el enlace "confirma tu suscripción"). La ley no la exige, pero es tu mejor prueba de que hubo permiso.
- Un enlace de baja que funcione en todos los correos.

## 5. Fuentes, iconos y vídeos de servidores ajenos

Aunque no tengas cookies ni newsletter, puede que tu app mande la IP de cada visitante a terceros. Pasa con Google Fonts cargado desde Google, librerías e iconos desde CDN, mapas de Google Maps o vídeos de YouTube incrustados. Los agentes de código lo hacen por defecto, porque es lo más rápido.

En enero de 2022, un tribunal regional de Múnich (LG München I, 3 O 17493/20) condenó al dueño de una web a pagar 100 euros a un visitante por mandar su IP a Google al cargar Google Fonts. Ojo con lo que es y lo que no: es una indemnización civil en Alemania, no una multa de la AEPD. Pero el razonamiento, que una IP es un dato personal y que esas fuentes se pueden usar sin conectarse a Google, vale para toda la UE.

Qué revisar:

- Descargar las fuentes y servirlas desde tu propio dominio. En proyectos con npm, paquetes como Fontsource lo hacen en un minuto.
- Sustituir los embeds de YouTube o Maps por una imagen que cargue el contenido real solo cuando el usuario haga clic.
- Repasar el `<head>` y la pestaña Red: cualquier dominio que no sea el tuyo necesita una razón.

## 6. Aviso legal, política de privacidad y de cookies

Muchas apps hechas con IA salen sin ninguno de los tres textos, o con uno genérico que no describe lo que hace la app.

- Aviso legal (artículo 10 de la LSSI): quién está detrás, con nombre o razón social, NIF, dirección y un email de contacto.
- Política de privacidad (artículo 13 del RGPD): qué datos recoges, para qué, con qué base legal, cuánto tiempo los guardas, a quién se los pasas (incluidos tus proveedores de IA y de hosting) y cómo ejercer los derechos.
- Política de cookies: qué cookies hay, quién las pone y para qué.

La AEPD multó con 12.000 euros a ChatWith.io (PS/00080/2023) por un conjunto de fallos: información de privacidad insuficiente, un diseño que empujaba a aceptar el tratamiento más invasivo y cookies sin consentimiento válido. Es un buen ejemplo de que los textos y el diseño de los botones también cuentan.

## 7. Los datos que le mandas a la IA

Si tu app manda a OpenAI, Anthropic o Google lo que escribe el usuario, estás comunicando datos personales a un tercero, muchas veces fuera de la UE. Eso tiene que aparecer en la política de privacidad, y el proveedor tiene que actuar como encargado del tratamiento, con su contrato de tratamiento de datos (casi todos lo ofrecen en sus condiciones para empresas o para la API).

Qué revisar:

- Enviar solo lo necesario: quitar nombres, emails o identificadores antes de llamar al modelo si no hacen falta.
- Revisar si el proveedor usa los datos de la API para entrenar y cuánto tiempo los guarda.
- No meter datos de salud, de menores u otros sensibles sin pensarlo dos veces.

## 8. Si tu app tiene un chatbot

Desde el 2 de agosto de 2026 se aplica el artículo 50 del Reglamento de IA de la UE. Obliga a que el usuario sepa que está hablando con una IA, salvo que sea evidente por el contexto. Basta con decirlo de forma clara al abrir el chat. Si tu app genera imágenes, audio o vídeo, el mismo artículo pide marcar ese contenido como artificial.

## 9. Menores de 14 años

En España, solo a partir de los 14 años una persona puede dar su consentimiento para que se traten sus datos (artículo 7 de la LOPDGDD). Por debajo hace falta el de sus padres o tutores. Si tu app puede atraer a menores, pide la edad en el registro y bloquea o pide consentimiento parental cuando sea menor de 14.

## 10. Pagos y suscripciones

Si cobras, entra la ley de consumidores (TRLGDCU). Los puntos que más se olvidan:

- Derecho de desistimiento de 14 días naturales. Si no informas de él, el plazo se alarga hasta 12 meses.
- En contenido digital, el usuario solo pierde ese derecho al empezar a usarlo si antes ha dado su consentimiento expreso, ha reconocido que lo pierde y le has enviado la confirmación del contrato. Hace falta una casilla para ello.
- La baja tiene que poder hacerse por la misma vía que el alta. Si te das de alta con dos clics, no puede costar una llamada darse de baja.
- Avisar antes de renovar. Desde la Ley 10/2025, de servicios de atención a la clientela, en los contratos que se renuevan hay que avisar al usuario con 15 días de antelación de que se acaba el plazo para no renovar y de lo que pasa si no lo hace.
- Precio final claro, con impuestos, antes de pagar.

## 11. La seguridad básica que el vibe coding se salta

El RGPD también exige proteger los datos que guardas (artículo 32) y, si hay una brecha, avisar a la AEPD en 72 horas (artículo 33). Las apps hechas con IA fallan aquí por cosas muy concretas:

- Claves de API o secretos en el código del frontend o subidos al repositorio.
- Bases de datos abiertas: tablas de Supabase sin RLS o reglas de Firebase que dejan leer todo.
- Endpoints que devuelven datos de otros usuarios sin comprobar quién pregunta.
- Contraseñas guardadas sin hash o logs con emails y teléfonos.

Si vendes productos o servicios online y no eres una microempresa, revisa también la accesibilidad, que es obligatoria desde junio de 2025 por la Ley 11/2023.

## Lo que hay que tener en cuenta

- Las cifras de este artículo son casos reales, no lo que te va a pasar a ti. La AEPD suele actuar por reclamaciones de usuarios, y el importe depende de cada caso.
- La multa de Múnich es una indemnización entre particulares en Alemania. La cito porque explica bien el problema de las fuentes, no porque en España haya un caso igual.
- Hacerlo bien no es caro. Casi todo son cambios pequeños en el código: un banner que bloquee de verdad, fuentes en tu servidor, una casilla sin marcar y tres textos legales. El prompt de arriba te dice cuáles te faltan.

Si lo pasas por tu proyecto, me interesa saber qué te encuentra. Cuéntamelo en Instagram.

## Fuentes

- [AEPD, resolución PS/00444/2024 (EDA TV Consulting, Google Analytics antes del consentimiento)](https://www.aepd.es/documento/ps-00444-2024.pdf)
- [AEPD, resolución PS/00110/2024 (Nude Project, publicidad por email sin consentimiento)](https://www.aepd.es/documento/ps-00110-2024.pdf)
- [AEPD, resolución PS/00080/2023 (ChatWith.io)](https://www.aepd.es/documento/ps-00080-2023.pdf)
- [AEPD, Guía sobre el uso de las cookies](https://www.aepd.es/guias/guia-cookies.pdf)
- [Ley 34/2002 de servicios de la sociedad de la información (LSSI), texto consolidado](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)
- [Ley Orgánica 3/2018 de protección de datos (LOPDGDD)](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- [Reglamento General de Protección de Datos (RGPD)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios (TRLGDCU)](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555)
- [Ley 10/2025, de servicios de atención a la clientela](https://www.boe.es/eli/es/l/2025/12/26/10)
- [Ministerio de Consumo, nota sobre las renovaciones de suscripciones](https://www.dsca.gob.es/es/consumo/nota-informativa-nueva-regulacion-suscripciones-ley-servicios-atencion-clientela)
- [Reglamento (UE) 2024/1689 de inteligencia artificial](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- [LG München I, sentencia de 20 de enero de 2022, 3 O 17493/20](https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612)
- [WP Tavern, "German Court Fines Website Owner for Violating the GDPR by Using Google-Hosted Fonts"](https://wptavern.com/german-court-fines-website-owner-for-violating-the-gdpr-by-using-google-hosted-fonts), 3 de febrero de 2022
- [Marketing4eCommerce, "Nude Project, multada por la AEPD con 20 mil € por enviar publicidad sin consentimiento"](https://marketing4ecommerce.net/multa-nude-project/), 22 de enero de 2025
