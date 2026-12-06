# Portafolio profesional 1.0.0

Proyecto Next.js + TypeScript + Tailwind CSS. Requiere Node.js 20.9 o superior y npm.

## Instalación local

1. Descomprime el ZIP y abre una terminal en la carpeta del proyecto.
2. Ejecuta `npm install`.
3. Ejecuta `npm run dev` y abre http://localhost:3000.
4. Para verificar tipos y compilación: `npm run typecheck` y `npm run build`.

## Personalización
Edita `profile.ts` con nombre, correo, URL de LinkedIn y GitHub. Los campos vacíos no generan enlaces. Revisa la formación y las descripciones antes de publicar. Las ilustraciones de proyectos son tarjetas tipográficas provisionales, no capturas reales. El sitio es una página con secciones; los casos de estudio multipágina quedan para 1.1.0.

## Despliegue
Sube el proyecto a un repositorio GitHub (sin node_modules ni .next), impórtalo en Vercel como Next.js y ejecuta el despliegue. Conecta tu dominio cuando lo tengas. No requiere base de datos ni secretos. No es un plugin WordPress.

## Pruebas de aceptación pendientes
- Compilación y comprobación TypeScript.
- Navegación y menú móvil; teclado y foco visible.
- Cambio de tema y persistencia tras recarga.
- Filtros de proyectos y enlaces externos.
- Visualización a 375, 768 y 1440 px.
- Configuración de contacto y metadatos.

No se han instalado dependencias ni ejecutado pruebas de navegador en el entorno de entrega.
