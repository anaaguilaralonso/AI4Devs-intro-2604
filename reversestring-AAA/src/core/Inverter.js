export class StringInverter {
  /**
   * Invierte el orden de una cadena de texto.
   * @param {string} text 
   * @returns {string}
   * @throws {TypeError} Si la entrada no es un string.
   */
  reverse(text) {
    if (typeof text !== 'string') {
      throw new TypeError("La entrada debe ser una cadena de texto");
    }
    
    // Usamos el spread operator para manejar correctamente caracteres Unicode/Emojis
    return [...text].reverse().join('');
  }
}