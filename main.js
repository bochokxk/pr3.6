import Pokemon from './pokemon.js';
import random, { el, createClickCounter, appendLog } from './utils.js';
import { pokemons } from './pokemons.js';

let player1 = null;
let player2 = null;

const $control = document.querySelector('.control');
const $img1 = document.getElementById('img-player1');
const $img2 = document.getElementById('img-player2');

function pickRandomPokemon(exceptName = null) {
    const pool = exceptName ? pokemons.filter(p => p.name !== exceptName) : pokemons;
    const idx = Math.floor(Math.random() * pool.length);
    return pool[idx];
}

function clearControls() {
    if ($control) $control.innerHTML = '';
}

function setSprites() {
    if ($img1 && player1) {
        $img1.src = player1.img || $img1.src;
        $img1.alt = player1.name;
    }
    if ($img2 && player2) {
        $img2.src = player2.img || $img2.src;
        $img2.alt = player2.name;
    }
}

function enemyTurn() {
    if (!player1 || !player2) return;
    if (player1.hp.current === 0 || player2.hp.current === 0) return;
    const enemyAttack = player2.attacks?.[Math.floor(Math.random() * player2.attacks.length)];
    if (enemyAttack) {
        player2.attack(player1, enemyAttack.minDamage, enemyAttack.maxDamage);
    }
}

function generateAttackButtons() {
    clearControls();
    if (!player1) return;
    if (!$control) return;

    player1.attacks.forEach((attack) => {
        const $btn = document.createElement('button');
        $btn.classList.add('button');
        $btn.innerText = attack.name;
        $control.appendChild($btn);

        const counter = createClickCounter(attack.name, attack.maxCount, $btn);
        $btn.addEventListener('click', () => {
            if (!counter()) return;
            player1.attack(player2, attack.minDamage, attack.maxDamage, () => {
                if (player2.hp.current === 0) {
                    appendLog({ text: `${player2.name} повержений! Новий ворог з'являється...` });
                    spawnEnemy();
                    generateAttackButtons();
                } else {
                    enemyTurn();
                    if (player1.hp.current === 0) {
                        appendLog({ text: `${player1.name} програв. Рестарт гри...` });
                        game.resetGame();
                    }
                }
            });
        });
    });
}

function spawnEnemy() {
    const enemyBase = pickRandomPokemon(player1?.name || null);
    player2 = new Pokemon({
        ...enemyBase,
        selectors: {
            name: 'name-player2',
            hp: 'health-player2',
            progressbar: 'progressbar-player2',
        },
    });
    setSprites();
}

class Game {
    startGame() {
        const base1 = pokemons.find(p => p.name === 'Pikachu') || pickRandomPokemon();
        const base2 = pickRandomPokemon(base1.name);

        player1 = new Pokemon({
            ...base1,
            selectors: {
                name: 'name-player1',
                hp: 'health-player1',
                progressbar: 'progressbar-player1',
            },
        });

        player2 = new Pokemon({
            ...base2,
            selectors: {
                name: 'name-player2',
                hp: 'health-player2',
                progressbar: 'progressbar-player2',
            },
        });

        setSprites();
        generateAttackButtons();
    }

    resetGame() {
        const logs = document.getElementById('logs');
        if (logs) logs.innerHTML = '';
        const base1 = pickRandomPokemon();
        const base2 = pickRandomPokemon(base1.name);

        player1 = new Pokemon({
            ...base1,
            selectors: {
                name: 'name-player1',
                hp: 'health-player1',
                progressbar: 'progressbar-player1',
            },
        });

        player2 = new Pokemon({
            ...base2,
            selectors: {
                name: 'name-player2',
                hp: 'health-player2',
                progressbar: 'progressbar-player2',
            },
        });

        setSprites();
        generateAttackButtons();
    }
}

const game = new Game();

document.addEventListener('DOMContentLoaded', () => {
    game.startGame();

    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', () => game.resetGame());
    }
});
