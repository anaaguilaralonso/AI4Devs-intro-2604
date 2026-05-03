# Chatbot

Gemini con Modelo Fast

# Prompt1

Actúa como un Ingeniero de Prompting con amplios conocimientos en JavaScript
Dada la tarea "Crea una página web con lógica en JavaScript que invierta el orden de una cadena de texto. 
Ejemplo: si introduzco AI4Devs, la aplicación debe devolver sveD4IA.". 
Crea un prompt en MD que defina y describa los pasos a dar. 
Asegura Que el usuario tenga buena experiencia y que tenga una interfaz sencilla, minimalista pensada para usarse en un dispositivo móvil.
Añade un plan de testing con todos los casos que veas necesario y define unas clases de equivalencia para que no dejemos sueltos corner cases. Que use Vitest.
Debe aplicar buenas prácticas en usando patrones cuando sea necesario así como siguiendo los principios SOLID. 
Separa el código en módulos de ui y lógica de negocio.  

# Prompt 2

Ejecuta el plan 

## Prompt generado

Prompt: Mobile-First String Inverter (SOLID Architecture)
Contexto:
Eres un desarrollador Frontend Senior experto en JavaScript moderno y Clean Architecture. Tu objetivo es crear una aplicación web funcional, minimalista y optimizada para dispositivos móviles que invierta cadenas de texto.

Requerimientos Funcionales:

El usuario introduce un string (ej. AI4Devs).

La aplicación muestra el resultado invertido (ej. sveD4IA).

Interfaz Mobile-First: Diseño limpio, botones grandes, tipografía legible y centrada en la experiencia táctil.

Especificaciones Técnicas:

Arquitectura: Separa estrictamente la lógica de negocio de la manipulación del DOM (UI).

Principios: Aplica SOLID. Especialmente el principio de Responsabilidad Única (SRP).

Patrones: Usa el patrón de Módulos (ES6 Modules).

Estilo: Usa CSS moderno (Flexbox/Grid) para un look minimalista.

Estructura de Archivos Solicitada

1. Business Logic (/src/core/)

stringInverter.js: Clase o función pura que realiza la inversión. Debe ser agnóstica a la web.

1. UI Layer (/src/ui/)

domHandler.js: Gestiona los eventos del input, el click del botón y la renderización del resultado.

1. Entry Point

main.js: Orquestador que inicializa la aplicación.

Plan de Testing y Calidad
Estrategia de Pruebas (Vitest)

Crea un archivo stringInverter.test.js que cubra los siguientes escenarios:

Clases de Equivalencia y Corner Cases:

Cadenas Estándar: Caracteres alfanuméricos simples.

Cadenas Vacías: Debe retornar un string vacío sin romper la app.

Caracteres Especiales y Espacios: Debe respetar símbolos y espacios (ej. "Hola Mundo" -> "odnuM aloH").

Palíndromos: Verificar que la salida sea igual a la entrada.

Entradas no válidas: Manejo de null o undefined (debe lanzar error o manejarlo con gracia según SOLID).

Instrucciones de Salida (Output Format)
HTML: Estructura semántica con un  y elementos accesibles.

CSS: Estilo minimalista con una paleta de colores neutra (ej. blanco, gris suave, acento azul eléctrico).

JS: Código comentado explicando cómo se aplica la inversión de responsabilidades.

Test Suite: Código completo para ejecutar con Vitest.

🛠️ Notas para el Ingeniero (Justificación técnica)
Para asegurar que el resultado sea de nivel profesional, el prompt anterior fuerza la separación de carpetas. Aquí te explico por qué:

UI vs Logic: Al separar /core de /ui, permitimos que la lógica de inversión sea testeada en entornos de Node.js (con Vitest) sin necesidad de simular un navegador (JSDOM), lo que hace los tests más rápidos y fiables.

Diseño Minimalista: Se sugiere un enfoque centrado en el pulgar (bottom-heavy o center-focused) para facilitar la interacción en móviles.

SOLID: El stringInverter no sabe que existe un botón o un input; solo recibe datos y devuelve datos. El domHandler se encarga de la "suciedad" del mundo real (el DOM).

Ejemplo de Clases de Equivalencia para el Test

Clase de Equivalencia	Entrada de Prueba	Resultado Esperado
Texto Alfanumérico	AI4Devs	sveD4IA
String de un carácter	A	A
String con espacios	Go Map	paM oG
String vacío	""	""
Valores Nulos	null	Error / Exception