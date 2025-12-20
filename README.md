# Autocorrect Plugin Spanish

Un plugin para [Obsidian](https://obsidian.md/) que proporciona funcionalidad de autocorrección para el idioma Español.

## Características

- Autocorrección automática de palabras en Español
- Configuración personalizable
- Soporte completo para Obsidian 0.15.0+

## Instalación

### Método 1: Desde la Community Plugin Store
1. Abre Obsidian
2. Ve a **Configuración** → **Plugins comunitarios**
3. Busca "Autocorrect Plugin Spanish"
4. Haz clic en **Instalar**
5. Activa el plugin

### Método 2: Instalación Manual
1. Descarga los archivos desde [Github](https://github.com/Moisesunu/autocorrect-plugin-spanish)
2. Copia la carpeta a `.obsidian/plugins/autocorrect-plugin-spanish`
3. Recarga Obsidian
4. Activa el plugin en **Configuración** → **Plugins comunitarios**

## Uso

Una vez instalado y activado, el plugin corregirá automáticamente errores ortográficos comunes en Español mientras escribes.

## Configuración
Accede a las opciones del plugin en **Configuración** → **Autocorrect Plugin Spanish** para personalizar:
- Palabras a corregir
- Atajos de teclado
- Otras preferencias

## Requisitos

- Obsidian v0.15.0 o superior
- Solo disponible para desktop

## Desarrolladores

### Requisitos previos
- Node.js (version 16+)
- npm 

### Instalación de dependencias
```bash
npm install
```

### Compilación
```bash
npm run build
```

### Lint
```bash
npm run lint
```

### Desarrollo con hot reload
```bash
npm run dev
```

## Estructura del proyecto

- `src/main.ts` - Punto de entrada principal del plugin
- `src/settings.ts` - Configuración y opciones del plugin
- `manifest.json` - Metadatos del plugin
- `styles.css` - Estilos personalizados

## Licencia 
Este proyecto está bajo la licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

## Autor

- **Moisesunu** - [Github](https://github.com/Moisesunu)

## Soporte 

Si encuentras problemas o tienes sugerencias, por favor abre un [issue en Github](https://github.com/Moisesunu/autocorrect-plugin-spanish/issues).

----

*Este plugin fue creado para mejorar la experiencia de escritura en Español dentro de Obsidian.*