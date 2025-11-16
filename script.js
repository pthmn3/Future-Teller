document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    const startButton = document.getElementById('start-button');
    const loaderWrapper = document.querySelector('.loader-wrapper');
    const mainContent = document.getElementById('main-content');
    const loaderText = document.getElementById('loader-text');
    
    const englishResultDiv = document.getElementById('english-result');
    const sinhalaResultDiv = document.getElementById('sinhala-result');

    startButton.addEventListener('click', () => {
        // Hide welcome screen and show loader
        welcomeScreen.style.display = 'none';
        loaderWrapper.classList.remove('hidden');

        // --- Start loading animation and text cycling ---
        const loadingMessages = [
            { en: "Searching the cosmos...", si: "විශ්වය සොයමින්..." },
            { en: "Consulting the temporal streams...", si: "කාල ධාරා විමසමින්..." },
            { en: "Gazing into the future...", si: "අනාගතය දෙස බලමින්..." },
            { en: "Unveiling tomorrow's secret...", si: "හෙට දවසේ රහස හෙළිදරව් කරමින්..." },
            { en: "Connecting with the cosmic calendar...", si: "විශ්වීය දින දර්ශනය හා සම්බන්ධ වෙමින්..." }
        ];
        let messageIndex = 0;

        const updateLoaderText = () => {
            loaderText.innerHTML = `
                <span>${loadingMessages[messageIndex].en}</span><br>
                <span>${loadingMessages[messageIndex].si}</span>
            `;
            messageIndex = (messageIndex + 1) % loadingMessages.length;
        };

        updateLoaderText();
        const messageInterval = setInterval(updateLoaderText, 800);

        // --- Logic for revealing content after a delay ---
        setTimeout(() => {
            clearInterval(messageInterval);
            loaderWrapper.style.display = 'none';
            mainContent.classList.remove('hidden');
            
            // --- Date calculation logic ---
            const englishDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            const sinhalaDays = ["ඉරිදා", "සඳුදා", "අඟහරුවාදා", "බදාදා", "බ්‍රහස්පතින්දා", "සිකුරාදා", "සෙනසුරාදා"];

            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(today.getDate() + 1);

            const dayIndex = tomorrow.getDay();
            const englishDay = englishDays[dayIndex];
            const sinhalaDay = sinhalaDays[dayIndex];

            englishResultDiv.textContent = `Tomorrow is ${englishDay}`;
            sinhalaResultDiv.textContent = `හෙට ${sinhalaDay}`;

        }, 5000);
    });
});