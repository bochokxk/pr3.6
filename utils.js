export default function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function el(id) {
    return document.getElementById(id);
}

export function createEl(tag, { className = '', text = '', attrs = {} } = {}) {
    const elem = document.createElement(tag);
    if (className) elem.className = className;
    if (text) elem.textContent = text;
    Object.entries(attrs).forEach(([k, v]) => elem.setAttribute(k, v));
    return elem;
}

export function appendLog({ text, damage = null, remainingHp = null, className = '' } = {}) {
    const logsDiv = el('logs');
    if (!logsDiv) return;

    const time = new Date().toLocaleTimeString();
    const dmgPart = damage !== null ? ` — втрата ${damage}` : '';
    const hpPart = remainingHp !== null ? `, залишилось ${remainingHp} HP` : '';

    const p = createEl('p', { className, text: `${time} — ${text}${dmgPart}${hpPart}` });
    logsDiv.insertBefore(p, logsDiv.firstChild);

    const MAX_LOGS = 20;
    while (logsDiv.children.length > MAX_LOGS) logsDiv.removeChild(logsDiv.lastChild);
}

export function generateLog(firstPerson, secondPerson) {
    const logs = [
        `${firstPerson.name} вспомнил что-то важное, но неожиданно ${secondPerson.name}, не помня себя от испуга, ударил в предплечье врага.`,
        `${firstPerson.name} поперхнулся, и за это ${secondPerson.name} с испугу приложил прямой удар коленом в лоб врага.`,
        `${firstPerson.name} забылся, но в это время наглый ${secondPerson.name}, приняв волевое решение, неслышно подойдя сзади, ударил.`,
        `${firstPerson.name} пришел в себя, но неожиданно ${secondPerson.name} случайно нанес мощнейший удар.`,
        `${firstPerson.name} поперхнулся, но в это время ${secondPerson.name} нехотя раздробил кулаком противника.`,
        `${firstPerson.name} удивился, а ${secondPerson.name} пошатнувшись влепил подлый удар.`,
        `${firstPerson.name} высморкался, но неожиданно ${secondPerson.name} провел дробящий удар.`,
        `${firstPerson.name} пошатнулся, и внезапно наглый ${secondPerson.name} беспричинно ударил в ногу противника.`,
        `${firstPerson.name} расстроился, как вдруг, неожиданно ${secondPerson.name} случайно влепил стопой в живот соперника.`,
        `${firstPerson.name} пытался что-то сказать, но вдруг, неожиданно ${secondPerson.name} со скуки, разбил бровь сопернику.`
    ];
    const idx = Math.floor(Math.random() * logs.length);
    return logs[idx];
}

export function createClickCounter(buttonName, maxClicks, buttonElement) {
    let clicks = 0;
    const originalText = buttonElement.textContent;
    
    buttonElement.textContent = `${originalText} (${maxClicks})`;
    
    return function() {
        if (clicks < maxClicks) {
            clicks++;
            const left = maxClicks - clicks;
            console.log(`Кнопка "${buttonName}": клік ${clicks} з ${maxClicks}, залишилось ${left}`);
            
            buttonElement.textContent = `${originalText} (${left})`;
            
            if (left === 0) {
                buttonElement.disabled = true;
                buttonElement.style.opacity = '0.5';
                buttonElement.style.cursor = 'not-allowed';
            }
            
            return true;
        } else {
            console.log(`Кнопка "${buttonName}": ліміт вичерпано!`);
            return false;
        }
    };
}
