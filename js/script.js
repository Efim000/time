class CountdownTimer {
    constructor(year, month, day, hour, minute, second, element) {
        this.targetDate = new Date(Date.UTC(year, month, day, hour, minute, second));
        this.element = element;
        this.intervalId = null;
        this.update();
        this.start();
    }

    formatNumber(num) {
        return num < 10 ? '0' + num : num;
    }

    getTimeRemaining() {
        const now = Date.now();
        let diff = this.targetDate - now;

        if (diff < 0) {
            const nextYear = this.targetDate.getUTCFullYear() + 1;
            this.targetDate = new Date(Date.UTC(nextYear, 5, 1, 0, 0, 0));
            diff = this.targetDate - now;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        return { days, hours, minutes, seconds };
    }

    update() {
        const { days, hours, minutes, seconds } = this.getTimeRemaining();
        this.element.textContent = `${days}д ${this.formatNumber(hours)}:${this.formatNumber(minutes)}:${this.formatNumber(seconds)}`;
    }

    start() {
        if (this.intervalId) return;
        this.intervalId = setInterval(() => this.update(), 1000);
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const now = new Date();
    const currentYear = now.getUTCFullYear();
    const currentMonth = now.getUTCMonth();

    let targetYear = currentYear;
    const targetMonth = 5;      
    const targetDay = 1;
    const targetHour = 0;
    const targetMinute = 0;
    const targetSecond = 0;

    const targetThisYear = Date.UTC(targetYear, targetMonth, targetDay, targetHour, targetMinute, targetSecond);


    if (Date.now() >= targetThisYear) {
        targetYear = currentYear + 1;
    }

    const timerElement = document.getElementById('timer');
    if (timerElement) {
        new CountdownTimer(targetYear, targetMonth, targetDay, targetHour, targetMinute, targetSecond, timerElement);
    } else {
        console.error('Элемент с id "timer" не найден!');
    }
});