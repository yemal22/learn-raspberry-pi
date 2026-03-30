/* ========================================
   LABS INTERACTIFS - UTILITAIRES COMMUNS
   Raspberry Pi - Électronique & GPIO
   ======================================== */

// Formatage des nombres
function formatNumber(num, decimals = 2) {
    if (num >= 1e9) return (num / 1e9).toFixed(decimals) + ' G';
    if (num >= 1e6) return (num / 1e6).toFixed(decimals) + ' M';
    if (num >= 1e3) return (num / 1e3).toFixed(decimals) + ' k';
    if (num >= 1) return num.toFixed(decimals);
    if (num >= 1e-3) return (num * 1e3).toFixed(decimals) + ' m';
    if (num >= 1e-6) return (num * 1e6).toFixed(decimals) + ' µ';
    if (num >= 1e-9) return (num * 1e9).toFixed(decimals) + ' n';
    return num.toExponential(decimals);
}

// Formatage avec unité
function formatWithUnit(value, unit, decimals = 2) {
    const formatted = formatNumber(value, decimals);
    // Si déjà contient un préfixe, ajouter l'unité
    if (formatted.includes(' ')) {
        return formatted + unit;
    }
    return formatted + ' ' + unit;
}

// Calculs électriques
const Electrical = {
    // Loi d'Ohm
    voltage: (current, resistance) => current * resistance,
    current: (voltage, resistance) => voltage / resistance,
    resistance: (voltage, current) => voltage / current,

    // Puissance
    power: (voltage, current) => voltage * current,
    powerFromR: (voltage, resistance) => (voltage * voltage) / resistance,
    powerFromI: (current, resistance) => current * current * resistance,

    // Diviseur de tension
    voltageDivider: (vin, r1, r2) => vin * (r2 / (r1 + r2)),

    // Résistance LED
    ledResistance: (vcc, vled, current) => (vcc - vled) / current,

    // PWM - Tension moyenne
    pwmAverage: (vmax, dutyCycle) => vmax * (dutyCycle / 100),

    // Condensateur - Constante de temps RC
    rcTimeConstant: (r, c) => r * c,

    // Fréquence / Période
    frequency: (period) => 1 / period,
    period: (frequency) => 1 / frequency
};

// Couleurs des résistances
const ResistorColors = {
    values: {
        0: { color: '#000000', name: 'Noir' },
        1: { color: '#8B4513', name: 'Marron' },
        2: { color: '#FF0000', name: 'Rouge' },
        3: { color: '#FFA500', name: 'Orange' },
        4: { color: '#FFFF00', name: 'Jaune' },
        5: { color: '#00FF00', name: 'Vert' },
        6: { color: '#0000FF', name: 'Bleu' },
        7: { color: '#EE82EE', name: 'Violet' },
        8: { color: '#808080', name: 'Gris' },
        9: { color: '#FFFFFF', name: 'Blanc' }
    },
    multipliers: {
        0: 1,
        1: 10,
        2: 100,
        3: 1000,
        4: 10000,
        5: 100000,
        6: 1000000
    },
    tolerance: {
        gold: 5,
        silver: 10,
        none: 20
    },

    // Convertir valeur en bandes de couleur
    valueToBands: function(ohms) {
        if (ohms < 1) return null;

        let str = Math.round(ohms).toString();
        let multiplier = str.length - 2;
        if (multiplier < 0) multiplier = 0;

        let firstDigit = parseInt(str[0]);
        let secondDigit = str.length > 1 ? parseInt(str[1]) : 0;

        return {
            band1: this.values[firstDigit],
            band2: this.values[secondDigit],
            band3: this.values[multiplier],
            band4: { color: '#FFD700', name: 'Or (±5%)' }
        };
    }
};

// Valeurs standard de résistances (série E24)
const StandardResistors = [
    10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30,
    33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91,
    100, 110, 120, 130, 150, 160, 180, 200, 220, 240, 270, 300,
    330, 360, 390, 430, 470, 510, 560, 620, 680, 750, 820, 910,
    1000, 1100, 1200, 1300, 1500, 1600, 1800, 2000, 2200, 2400, 2700, 3000,
    3300, 3600, 3900, 4300, 4700, 5100, 5600, 6200, 6800, 7500, 8200, 9100,
    10000, 15000, 22000, 33000, 47000, 68000, 100000, 220000, 330000, 470000, 1000000
];

// Trouver la résistance standard la plus proche
function findNearestResistor(value) {
    return StandardResistors.reduce((prev, curr) =>
        Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
    );
}

// Caractéristiques des LEDs
const LEDTypes = {
    red: { vf: 2.0, color: '#ff4444', name: 'Rouge' },
    orange: { vf: 2.1, color: '#ff8c00', name: 'Orange' },
    yellow: { vf: 2.1, color: '#ffcc00', name: 'Jaune' },
    green: { vf: 2.2, color: '#44ff44', name: 'Vert' },
    blue: { vf: 3.2, color: '#4444ff', name: 'Bleu' },
    white: { vf: 3.2, color: '#ffffff', name: 'Blanc' },
    ir: { vf: 1.2, color: '#880088', name: 'Infrarouge' }
};

// Dessin de composants SVG
const SVGComponents = {
    // Résistance
    resistor: (x, y, value, rotation = 0) => `
        <g transform="translate(${x}, ${y}) rotate(${rotation})">
            <line x1="-30" y1="0" x2="-15" y2="0" stroke="#888" stroke-width="2"/>
            <rect x="-15" y="-6" width="30" height="12" fill="#d4a373" stroke="#8b6914" stroke-width="1"/>
            <line x1="15" y1="0" x2="30" y2="0" stroke="#888" stroke-width="2"/>
            <text x="0" y="20" text-anchor="middle" fill="#aaa" font-size="10">${formatWithUnit(value, 'Ω', 0)}</text>
        </g>
    `,

    // LED
    led: (x, y, color = '#ff0000', on = false) => `
        <g transform="translate(${x}, ${y})">
            <line x1="-20" y1="0" x2="-8" y2="0" stroke="#888" stroke-width="2"/>
            <polygon points="-8,-8 -8,8 8,0" fill="${on ? color : '#333'}" stroke="${color}" stroke-width="1"/>
            <line x1="8" y1="-8" x2="8" y2="8" stroke="${color}" stroke-width="2"/>
            <line x1="8" y1="0" x2="20" y2="0" stroke="#888" stroke-width="2"/>
            ${on ? `<circle cx="0" cy="0" r="15" fill="${color}" opacity="0.3"/>` : ''}
        </g>
    `,

    // Batterie / Source de tension
    battery: (x, y, voltage = 3.3) => `
        <g transform="translate(${x}, ${y})">
            <line x1="-20" y1="0" x2="-5" y2="0" stroke="#888" stroke-width="2"/>
            <line x1="-5" y1="-12" x2="-5" y2="12" stroke="#e74c3c" stroke-width="3"/>
            <line x1="5" y1="-6" x2="5" y2="6" stroke="#e74c3c" stroke-width="3"/>
            <line x1="5" y1="0" x2="20" y2="0" stroke="#888" stroke-width="2"/>
            <text x="0" y="25" text-anchor="middle" fill="#aaa" font-size="10">${voltage}V</text>
            <text x="-8" y="-15" fill="#e74c3c" font-size="8">+</text>
        </g>
    `,

    // Masse (Ground)
    ground: (x, y) => `
        <g transform="translate(${x}, ${y})">
            <line x1="0" y1="-10" x2="0" y2="0" stroke="#888" stroke-width="2"/>
            <line x1="-10" y1="0" x2="10" y2="0" stroke="#888" stroke-width="2"/>
            <line x1="-6" y1="4" x2="6" y2="4" stroke="#888" stroke-width="2"/>
            <line x1="-3" y1="8" x2="3" y2="8" stroke="#888" stroke-width="2"/>
        </g>
    `,

    // Bouton poussoir
    button: (x, y, pressed = false) => `
        <g transform="translate(${x}, ${y})">
            <line x1="-25" y1="0" x2="-10" y2="0" stroke="#888" stroke-width="2"/>
            <circle cx="-10" cy="0" r="3" fill="#888"/>
            <circle cx="10" cy="0" r="3" fill="#888"/>
            <line x1="10" y1="0" x2="25" y2="0" stroke="#888" stroke-width="2"/>
            <line x1="-10" y1="${pressed ? 0 : -8}" x2="10" y2="${pressed ? 0 : -8}" stroke="#666" stroke-width="2"/>
            ${!pressed ? '<line x1="0" y1="-8" x2="0" y2="-15" stroke="#666" stroke-width="2"/>' : ''}
        </g>
    `,

    // Condensateur
    capacitor: (x, y, value) => `
        <g transform="translate(${x}, ${y})">
            <line x1="-20" y1="0" x2="-3" y2="0" stroke="#888" stroke-width="2"/>
            <line x1="-3" y1="-10" x2="-3" y2="10" stroke="#3498db" stroke-width="2"/>
            <line x1="3" y1="-10" x2="3" y2="10" stroke="#3498db" stroke-width="2"/>
            <line x1="3" y1="0" x2="20" y2="0" stroke="#888" stroke-width="2"/>
            <text x="0" y="20" text-anchor="middle" fill="#aaa" font-size="10">${formatWithUnit(value, 'F', 0)}</text>
        </g>
    `,

    // GPIO Pin
    gpioPin: (x, y, number, state = 'low') => `
        <g transform="translate(${x}, ${y})">
            <rect x="-12" y="-12" width="24" height="24" rx="4" fill="${state === 'high' ? '#27ae60' : '#2c3e50'}" stroke="#888"/>
            <text x="0" y="4" text-anchor="middle" fill="white" font-size="10">${number}</text>
        </g>
    `
};

// Générateur de signal PWM pour canvas
function drawPWM(canvas, dutyCycle, frequency = 1000) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, width, height);

    // Grille
    ctx.strokeStyle = '#1a3a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
    }
    for (let i = 0; i < height; i += 20) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
    }

    // Signal PWM
    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 2;
    ctx.beginPath();

    const periodPx = width / 4; // 4 périodes visibles
    const highTime = periodPx * (dutyCycle / 100);
    const lowTime = periodPx - highTime;
    const highY = height * 0.2;
    const lowY = height * 0.8;

    let x = 0;
    ctx.moveTo(0, lowY);

    for (let cycle = 0; cycle < 4; cycle++) {
        // Montée
        ctx.lineTo(x, highY);
        // Plateau haut
        ctx.lineTo(x + highTime, highY);
        // Descente
        ctx.lineTo(x + highTime, lowY);
        // Plateau bas
        ctx.lineTo(x + periodPx, lowY);
        x += periodPx;
    }

    ctx.stroke();

    // Labels
    ctx.fillStyle = '#888';
    ctx.font = '10px sans-serif';
    ctx.fillText('HIGH (3.3V)', 5, highY - 5);
    ctx.fillText('LOW (0V)', 5, lowY + 15);
}

// Animation de clignotement LED
function animateLED(element, frequency, dutyCycle) {
    const period = 1000 / frequency;
    const onTime = period * (dutyCycle / 100);
    const offTime = period - onTime;

    let isOn = true;

    function toggle() {
        if (isOn) {
            element.classList.remove('off');
            setTimeout(() => {
                element.classList.add('off');
                isOn = false;
                setTimeout(toggle, offTime);
            }, onTime);
        } else {
            isOn = true;
            toggle();
        }
    }

    toggle();
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Simulation de bruit électrique
function addNoise(value, noisePercent = 5) {
    const noise = (Math.random() - 0.5) * 2 * (value * noisePercent / 100);
    return value + noise;
}

// Clamp value between min and max
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// Linear interpolation
function lerp(a, b, t) {
    return a + (b - a) * t;
}

// Map value from one range to another
function mapRange(value, inMin, inMax, outMin, outMax) {
    return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
}

// Generate Python code snippet
function generatePythonCode(code) {
    return code
        .replace(/\b(from|import|def|class|if|else|elif|while|for|in|return|and|or|not|True|False|None|try|except|with|as)\b/g, '<span class="keyword">$1</span>')
        .replace(/\b(print|range|len|int|float|str|input|open|GPIO|LED|Button|PWMLED|setup|output|input|cleanup)\b/g, '<span class="function">$1</span>')
        .replace(/(["'])(.*?)\1/g, '<span class="string">$1$2$1</span>')
        .replace(/(#.*)/g, '<span class="comment">$1</span>')
        .replace(/\b(\d+\.?\d*)\b/g, '<span class="number">$1</span>');
}

// Exporter les utilitaires
window.LabUtils = {
    formatNumber,
    formatWithUnit,
    Electrical,
    ResistorColors,
    StandardResistors,
    findNearestResistor,
    LEDTypes,
    SVGComponents,
    drawPWM,
    animateLED,
    debounce,
    addNoise,
    clamp,
    lerp,
    mapRange,
    generatePythonCode
};
