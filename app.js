
        const hourHand = document.getElementById('hour-hand');
        const minHand = document.getElementById('min-hand');
        const secHand = document.getElementById('sec-hand');
        
        const digitalTime = document.getElementById('digital-time');
        const digitalDate = document.getElementById('digital-date');

        function updateClock() {
            const now = new Date();
            
            const hours = now.getHours();
            const minutes = now.getMinutes();
            const seconds = now.getSeconds();

            // 1. Calculate Analog Hand Rotations
            const hourDeg = (hours % 12) * 30 + minutes * 0.5; // 30 degrees per hour
            const minDeg = minutes * 6 + seconds * 0.1;        // 6 degrees per minute
            const secDeg = seconds * 6;                        // 6 degrees per second

            hourHand.style.transform = `rotate(${hourDeg}deg)`;
            minHand.style.transform = `rotate(${minDeg}deg)`;
            secHand.style.transform = `rotate(${secDeg}deg)`;

            // 2. Build 12-Hour Digital Output Format
            const displayHours = String(hours % 12 || 12).padStart(2, '0');
            const displayMinutes = String(minutes).padStart(2, '0');
            const displaySeconds = String(seconds).padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';

            digitalTime.innerText = `${displayHours}:${displayMinutes}:${displaySeconds} ${ampm}`;

            // 3. Render Formatted Localized Date
            const dateOptions = { weekday: 'short', month: 'short', day: 'numeric' };
            digitalDate.innerText = now.toLocaleDateString('en-US', dateOptions);
        }

        // Initialize clock state and hook interval
        setInterval(updateClock, 1000);
        updateClock();
   