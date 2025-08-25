
# Personal Seguridad (Demo educativa para Netlify)

Este proyecto es un **ejemplo seguro** para practicar cómo enviar datos desde un sitio estático a tu **bot de Telegram**.
Incluye:
- Header con marca genérica.
- Formulario de **5 campos** (Nombre, Email, Teléfono, Ciudad, Mensaje) que **sí** envía a tu bot.
- Botón **Iniciar Sesión** que abre un **modal DEMO** (no envía usuario/contraseña).
- Footer fijo con enlaces e íconos de redes.
- Estilos responsive con **Bootstrap 5**.

⚠️ **Importante (uso responsable):**
- No uses este proyecto para suplantar identidades ni recolectar credenciales.
- No imites marcas registradas. Cambia colores, textos y dominios por los tuyos.
- El modal de “Iniciar Sesión” es **solo demostrativo** y no transmite datos sensibles.

## Configuración
1. Crea un bot con [@BotFather](https://t.me/BotFather) y copia el **token**.
2. Obtén tu **chat_id** (puedes usar [@userinfobot](https://t.me/userinfobot)).
3. Abre `script.js` y reemplaza:
   ```js
   const BOT_TOKEN = "AQUI_TU_TOKEN";
   const CHAT_ID = "AQUI_TU_CHAT_ID";
   ```

## Subir a Netlify
1. Crea una cuenta en Netlify.
2. Opción A: Arrastra y suelta la carpeta (o el .zip) en **Deploys**.
3. Opción B: Conecta un repo de Git y sube estos archivos.
4. No se necesita build: es un sitio estático (`index.html` en raíz).

## Estructura
```
personalseguridad_demo/
├─ index.html
├─ style.css
├─ script.js
└─ README.md
```

## Pruebas
- Abre el sitio desplegado, completa el formulario y presiona **Enviar**.
- Deberías recibir el mensaje en tu chat de Telegram configurado.
- Si no llega, revisa que `BOT_TOKEN` y `CHAT_ID` estén puestos y sin comillas extra.

## Licencia
Uso libre para fines educativos y pruebas. No se permite su uso para actividades fraudulentas.
