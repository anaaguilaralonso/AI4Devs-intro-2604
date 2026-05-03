export class InverterView {
  constructor(inverterLogic) {
    this.inverter = inverterLogic;
    this.input = document.getElementById('textInput');
    this.button = document.getElementById('invertBtn');
    this.display = document.getElementById('resultDisplay');
    
    this.init();
  }

  init() {
    this.button.addEventListener('click', () => this.handleInvert());
    // Permitir invertir al presionar "Enter" para mejor UX móvil
    this.input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleInvert();
    });
  }

  handleInvert() {
    const rawValue = this.input.value;
    try {
      const result = this.inverter.reverse(rawValue);
      this.render(result);
    } catch (error) {
      this.render("Error: Entrada inválida", true);
    }
  }

  render(message, isError = false) {
    this.display.textContent = message;
    this.display.style.color = isError ? '#ff4444' : '#2c3e50';
    // Feedback visual simple
    this.display.classList.add('fade-in');
    setTimeout(() => this.display.classList.remove('fade-in'), 500);
  }
}