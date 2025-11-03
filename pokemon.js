import random from './utils.js';
import { el, generateLog, appendLog } from './utils.js';

class Selectors {
    constructor(selectors) {
        this.elHP = el(selectors.hp);
        this.elProgressbar = el(selectors.progressbar);
        this.elName = el(selectors.name);
    }
}

export default class Pokemon extends Selectors {
    constructor({ name, hp, type, img, attacks = [], selectors }) {
        super(selectors);
        
        this.name = name;
        this.type = type || 'electric';
        this.img = img || '';
        this.hp = {
            current: hp,
            total: hp
        };
        this.attacks = Array.isArray(attacks) ? attacks : [];
        
        this.renderHP();
        if (this.elName) {
            this.elName.textContent = this.name;
        }
    }

    renderHP() {
        this.renderHPLife();
        this.renderProgressbarHP();
    }

    renderHPLife() {
        if (this.elHP) {
            this.elHP.textContent = `${this.hp.current} / ${this.hp.total}`;
        }
    }

    renderProgressbarHP() {
        if (this.elProgressbar) {
            const percent = Math.round((this.hp.current / this.hp.total) * 100);
            this.elProgressbar.style.width = percent + '%';
            
            this.elProgressbar.classList.remove('low', 'critical');
            if (percent <= 25) {
                this.elProgressbar.classList.add('critical');
            } else if (percent <= 50) {
                this.elProgressbar.classList.add('low');
            }
        }
    }

    changeHP(count, cb) {
        this.hp.current = Math.max(0, this.hp.current - count);
        this.renderHP();
        
        if (cb && typeof cb === 'function') {
            cb(count);
        }
    }

    attack(target, minDmg, maxDmg, cb) {
        const damage = random(minDmg, maxDmg);
        
        target.changeHP(damage, (dmg) => {
            const logText = generateLog(this, target);
            appendLog({ 
                text: logText, 
                damage: dmg, 
                remainingHp: target.hp.current 
            });
            
            if (cb && typeof cb === 'function') {
                cb(dmg);
            }
        });
    }
}
