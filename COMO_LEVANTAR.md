# Guía para Levantar el Proyecto "Panita"

Este documento explica los pasos necesarios para configurar y ejecutar el proyecto localmente.

## 1. Prerrequisitos

Asegúrate de tener instalado lo siguiente en tu sistema:
- **Node.js** (Versión 18 o superior recomendada)
- **npm** (Viene incluido con Node.js)

## 2. Instalación de Dependencias

Antes de correr el proyecto por primera vez, o si se han agregado nuevas librerías, ejecuta:

```powershell
npm install
```

## 3. Levantar el Servidor de Desarrollo

Para iniciar el proyecto en modo desarrollo (con recarga automática al guardar cambios), utiliza el siguiente comando:

```powershell
npm run dev
```

> [!IMPORTANT]
> No intentes correr `next dev` directamente a menos que tengas Next.js instalado globalmente. Lo correcto es usar el script de npm definido en el proyecto.

Una vez ejecutado, podrás ver el sitio en: [http://localhost:3000](http://localhost:3000)

## 4. Otros Comandos Útiles

### Construir para Producción
Genera una versión optimizada del sitio:
```powershell
npm run build
```

### Iniciar en Producción
Luego de hacer el build, puedes correr la versión de producción:
```powershell
npm run start
```

### Ejecutar Linter
Para revisar errores de código y estilo:
```powershell
npm run lint
```

## Solución de Problemas Comunes

- **"El término 'next' no se reconoce"**: Esto sucede porque intentas ejecutar `next` directamente. Usa siempre `npm run dev`.
- **Errores de dependencias**: Si algo no funciona correctamente, intenta borrar la carpeta `node_modules` y el archivo `package-lock.json`, y vuelve a ejecutar `npm install`.
