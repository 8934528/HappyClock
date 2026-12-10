export class ClockDisplay {
    constructor() {
        this.timeFormat = '24h';
        this.timerId = null;

        this.currentTime = document.getElementById('current-time');
        this.currentDate = document.getElementById('current-date');
        this.modalTime = document.getElementById('modal-time');

        this.hoursDigital = document.getElementById('hours-digital');
        this.minutesDigital = document.getElementById('minutes-digital');
        this.secondsDigital = document.getElementById('seconds-digital');

        this.stacks = {
            hourTens: document.getElementById('hour-tens-stack'),
            hourOnes: document.getElementById('hour-ones-stack'),
            minuteTens: document.getElementById('minute-tens-stack'),
            minuteOnes: document.getElementById('minute-ones-stack'),
            secondTens: document.getElementById('second-tens-stack'),
            secondOnes: document.getElementById('second-ones-stack')
        };

        this.buildColumns();
    }

    buildColumns() {
        this.fillStack(this.stacks.hourTens, 2);
        this.fillStack(this.stacks.hourOnes, 9);
        this.fillStack(this.stacks.minuteTens, 5);
        this.fillStack(this.stacks.minuteOnes, 9);
        this.fillStack(this.stacks.secondTens, 5);
        this.fillStack(this.stacks.secondOnes, 9);
    }

    fillStack(container, maxDigit) {
        if (!container) {
            return;
        }
        container.innerHTML = '';
        for (let i = 0; i <= maxDigit; i++) {
            const digit = document.createElement('div');
            digit.className = 'digit';
            digit.textContent = String(i);
            digit.dataset.value = String(i);
            container.appendChild(digit);
        }
    }

    setTimeFormat(format) {
        if (format === '12h' || format === '24h') {
            this.timeFormat = format;
            this.refresh();
        }
    }

    start() {
        this.refresh();
        if (this.timerId) {
            clearInterval(this.timerId);
        }
        this.timerId = setInterval(() => this.refresh(), 1000);
    }

    async refresh() {
        try {
            const response = await fetch('/api/time');
            if (!response.ok) {
                throw new Error(`status ${response.status}`);
            }
            const data = await response.json();
            if (!this.isValidTimeData(data)) {
                throw new Error('invalid time payload');
            }
            this.render(data);
        } catch {
            // fall back to local browser time when api is unreachable
            this.render(this.getLocalTimeData());
        }
    }

    isValidTimeData(data) {
        return (
            data &&
            Number.isInteger(data.hours) && data.hours >= 0 && data.hours <= 23 &&
            Number.isInteger(data.minutes) && data.minutes >= 0 && data.minutes <= 59 &&
            Number.isInteger(data.seconds) && data.seconds >= 0 && data.seconds <= 59 &&
            typeof data.date === 'string'
        );
    }

    getLocalTimeData() {
        const now = new Date();
        const sast = new Date(now.getTime() + 2 * 60 * 60 * 1000);
        return {
            hours: sast.getUTCHours(),
            minutes: sast.getUTCMinutes(),
            seconds: sast.getUTCSeconds(),
            date: now.toLocaleDateString('en-US', {
                timeZone: 'Africa/Johannesburg',
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
        };
    }

    render(data) {
        const isPM = data.hours >= 12;
        const displayHours = this.timeFormat === '12h' ? (data.hours % 12 || 12) : data.hours;

        const hourStr = String(displayHours).padStart(2, '0');
        const minuteStr = String(data.minutes).padStart(2, '0');
        const secondStr = String(data.seconds).padStart(2, '0');

        if (this.hoursDigital) this.hoursDigital.textContent = hourStr;
        if (this.minutesDigital) this.minutesDigital.textContent = minuteStr;
        if (this.secondsDigital) this.secondsDigital.textContent = secondStr;

        const suffix = this.timeFormat === '12h' ? (isPM ? ' PM' : ' AM') : '';
        const formatted = `${hourStr}:${minuteStr}:${secondStr}${suffix}`;

        if (this.currentTime) this.currentTime.textContent = formatted;
        if (this.currentDate) this.currentDate.textContent = data.date;
        if (this.modalTime) this.modalTime.textContent = formatted;

        this.updateColumn(this.stacks.hourTens, Number(hourStr[0]));
        this.updateColumn(this.stacks.hourOnes, Number(hourStr[1]));
        this.updateColumn(this.stacks.minuteTens, Number(minuteStr[0]));
        this.updateColumn(this.stacks.minuteOnes, Number(minuteStr[1]));
        this.updateColumn(this.stacks.secondTens, Number(secondStr[0]));
        this.updateColumn(this.stacks.secondOnes, Number(secondStr[1]));
    }

    updateColumn(container, activeValue) {
        if (!container) {
            return;
        }
        const digits = container.querySelectorAll('.digit');
        const count = digits.length;
        if (count === 0) {
            return;
        }

        const step = digits[0].offsetHeight || 24;
        const centerOffset = Math.floor((container.clientHeight - step) / 2);

        digits.forEach((digit) => {
            const value = Number(digit.dataset.value);
            digit.classList.remove('active', 'above-active', 'below-active');

            if (value === activeValue) {
                digit.classList.add('active');
            } else if (value === (activeValue - 1 + count) % count) {
                digit.classList.add('above-active');
            } else if (value === (activeValue + 1) % count) {
                digit.classList.add('below-active');
            }

            // wrap relative distance so active digit stays centered
            let delta = (value - activeValue + count) % count;
            if (delta > Math.floor(count / 2)) {
                delta -= count;
            }
            digit.style.top = `${centerOffset + delta * step}px`;
        });
    }
}
