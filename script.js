class LabWork {
    constructor() {
        this.array = [11, 5, 13, 7, 24];
        this.P = 15;
        this.F = 5;
        this.init();
    }

    init() {
        this.calculateBtn = document.getElementById('calculateBtn');
        this.output = document.getElementById('output');
        this.consoleOutput = document.getElementById('consoleOutput');
        this.clearConsoleBtn = document.getElementById('clearConsole');

        this.calculateBtn.addEventListener('click', () => this.calculate());
        this.clearConsoleBtn.addEventListener('click', () => this.clearConsole());
    }

    calculate() {
        this.showLoading(true);
        this.clearConsole();
        
        // Симулюємо невелику затримку для кращого UX
        setTimeout(() => {
            try {
                this.performCalculations();
                this.showLoading(false);
            } catch (error) {
                this.showError(error);
                this.showLoading(false);
            }
        }, 800);
    }

    showLoading(show) {
        if (show) {
            this.calculateBtn.classList.add('loading');
            this.calculateBtn.disabled = true;
        } else {
            this.calculateBtn.classList.remove('loading');
            this.calculateBtn.disabled = false;
        }
    }

    performCalculations() {
        let htmlOutput = '';
        
        // 1. Сума та середнє арифметичне
        const sum = this.array.reduce((acc, curr) => acc + curr, 0);
        const average = sum / this.array.length;
        htmlOutput += this.createResultSection(
            '1. Сума та середнє арифметичне',
            `Сума елементів масиву: <span class="result-highlight">${sum}</span>`,
            `Середнє арифметичне: <span class="result-highlight">${average.toFixed(2)}</span>`
        );

        // 2. Максимальний та мінімальний елементи
        const max = Math.max(...this.array);
        const min = Math.min(...this.array);
        const maxIndex = this.array.indexOf(max);
        const minIndex = this.array.indexOf(min);
        htmlOutput += this.createResultSection(
            '2. Максимальний та мінімальний елементи',
            `Максимальний: <span class="result-highlight">${max}</span> (індекс: ${maxIndex})`,
            `Мінімальний: <span class="result-highlight">${min}</span> (індекс: ${minIndex})`
        );

        // 3. Елементи більші за поріг P
        const countGreaterThanP = this.array.filter(num => num > this.P).length;
        htmlOutput += this.createResultSection(
            '3. Елементи більші за поріг P',
            `Кількість елементів більших за ${this.P}: <span class="result-highlight">${countGreaterThanP}</span>`
        );

        // 4. Масив парних чисел
        const evenArray = this.array.filter(num => num % 2 === 0);
        htmlOutput += this.createResultSection(
            '4. Масив парних чисел',
            `Парні числа: <span class="result-highlight">[${evenArray.join(', ')}]</span>`
        );

        // 5. Факторіал
        const factorialResult = this.factorial(this.F);
        htmlOutput += this.createResultSection(
            '5. Факторіал числа F',
            `Факторіал ${this.F}! = <span class="result-highlight">${factorialResult}</span>`
        );

        // 6. Рівень успішності
        const grade = this.getGrade(average);
        htmlOutput += this.createResultSection(
            '6. Рівень успішності',
            `Середнє значення: <span class="result-highlight">${average.toFixed(2)}</span>`,
            `Оцінка: <span class="result-highlight">${grade}</span>`
        );

        // Фінальні результати
        htmlOutput += this.createResultSection(
            '📊 ФІНАЛЬНІ РЕЗУЛЬТАТИ',
            `Сума: ${sum} | Середнє: ${average.toFixed(2)} | Макс: ${max} | Мін: ${min}`,
            `Кількість > P: ${countGreaterThanP} | Факторіал: ${factorialResult} | Оцінка: ${grade}`
        );

        this.output.innerHTML = htmlOutput;
        this.logToConsole('✅ Обчислення успішно завершені!');
    }

    createResultSection(title, ...lines) {
        return `
            <div class="result-section">
                <div class="result-title">${title}</div>
                ${lines.map(line => `<div class="result-value">${line}</div>`).join('')}
            </div>
        `;
    }

    factorial(n) {
        if (n < 0) return undefined;
        if (n === 0 || n === 1) return 1;
        
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    getGrade(average) {
        if (average >= 13) return 'A';
        if (average >= 10) return 'B';
        if (average >= 7) return 'C';
        if (average >= 5) return 'D';
        return 'F';
    }

    logToConsole(message) {
        const timestamp = new Date().toLocaleTimeString();
        const consoleLine = document.createElement('div');
        consoleLine.className = 'console-line';
        consoleLine.innerHTML = `<span style="color: #565f89">[${timestamp}]</span> ${message}`;
        this.consoleOutput.appendChild(consoleLine);
        this.consoleOutput.scrollTop = this.consoleOutput.scrollHeight;

        // Також вивід в браузерну консоль
        console.log(message);
    }

    showError(error) {
        this.output.innerHTML = `
            <div style="color: #f7768e; text-align: center; padding: 40px;">
                <h3>❌ Сталася помилка!</h3>
                <p>${error.message}</p>
            </div>
        `;
        this.logToConsole(`❌ Помилка: ${error.message}`);
    }

    clearConsole() {
        this.consoleOutput.innerHTML = '';
        this.logToConsole('🚀 Консоль очищена. Готовий до нових обчислень...');
    }
}

// Ініціалізація при завантаженні сторінки
document.addEventListener('DOMContentLoaded', () => {
    new LabWork();
});