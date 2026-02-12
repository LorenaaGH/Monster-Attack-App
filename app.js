const ATTACK_VALUE = 15;
const MONSTER_ATTACK_VALUE = 25;
const  STRONG_ATTACK_VALUE = 33;
const HEAL_VALUE = 15;

const MODE_ATTACK = 'ATTACK';
const MODE_STRONG_ATTACK = 'STRONG_ATTACK';
const LOG_EVENT_PLAYER_ATTACK = 'PLAYER_ATTACK';
const LOG_EVENT_PLAYER_STRONG_ATTACK = 'PLAYER_STRONG_ATTACK';
const LOG_EVENT_MONSTER_ATTACK = 'MONSTER_ATTACK';
const LOG_EVENT_PLAYER_HEAL = 'PLAYER_HEAL';
const LOG_EVENT_GAME_OVER = 'GAME_OVER';

const enteredValue = prompt('Maximum life for you and the monster.', '100');

lastLoggedEntry = 0;
let choosenMaxLife = parseInt(enteredValue);
let battleLog = [];

if (isNaN(choosenMaxLife) || choosenMaxLife <= 0) {
    choosenMaxLife = 100;
}
let currentMonsterHealth = choosenMaxLife;
let currentPlayerHealth = choosenMaxLife;
let hasBonusLife = true;

adjustHealthBars(choosenMaxLife);

function writeToLog(ev, val, monsterHealth, playerHealth) {
        logEntry = {
            event: ev,
            value: val,
            finalMonsterhealth: monsterHealth,
            finalPlayerHealth: playerHealth
     };
     if (ev === LOG_EVENT_PLAYER_ATTACK) {
    logEntry.target = 'MONSTER';
    battleLog.push(logEntry);
    } else if (ev === LOG_EVENT_MONSTER_ATTACK) {
        logEntry = {
        event: ev,
        value: val,
        target: 'MONSTER',
        finalMonsterhealth: monsterHealth,
        finalPlayerHealth: playerHealth
        };
        battleLog.push(logEntry);
    }else if (ev === LOG_EVENT_PLAYER_STRONG_ATTACK) {
        let logEntry = {
        event: ev,
        value: val,
        target: 'MONSTER',
        finalMonsterhealth: monsterHealth,
        finalPlayerHealth: playerHealth
    };
    battleLog.push(logEntry);
    } else if (ev === LOG_EVENT_PLAYER_HEAL) {
    let logEntry = {
        event: ev,
        value: val,
        target: 'PLAYER',
        finalMonsterhealth: monsterHealth,
        finalPlayerHealth: playerHealth
    };
    battleLog.push(logEntry);
} else if (ev === LOG_EVENT_GAME_OVER) {
    let logEntry = {
        event: ev,
        value: val,
        finalMonsterhealth: monsterHealth,
        finalPlayerHealth: playerHealth
    }
    battleLog.push(logEntry);
}
}

function reset() {
    currentMonsterHealth = choosenMaxLife;
    currentPlayerHealth = choosenMaxLife;
    hasBonusLife = true;
    resetGame(choosenMaxLife);
}

function endRound() {
    const initalPlayerHealth = currentPlayerHealth;
    const playerDemage = dealPlayerDamage(MONSTER_ATTACK_VALUE);
    currentPlayerHealth -= playerDemage;
    writeToLog(LOG_EVENT_MONSTER_ATTACK, playerDemage, currentMonsterHealth, currentPlayerHealth);

    if (currentPlayerHealth <= 0 && hasBonusLife) {
        hasBonusLife = false;
        removeBonusLife();
        currentPlayerHealth = initalPlayerHealth;
        setPlayerHealth(initalPlayerHealth);
        alert('You would be dead but the bonus life saved you!')
    }

    if (currentMonsterHealth <= 0 && currentPlayerHealth > 0) {
         alert('You won!');
         writeToLog(LOG_EVENT_GAME_OVER, 'PLAYER WON', currentMonsterHealth, currentPlayerHealth);
         reset();
    }else if (currentPlayerHealth <= 0 && currentMonsterHealth > 0) {
        alert('You lost!');
        writeToLog(LOG_EVENT_GAME_OVER, 'MONSTER WON', currentMonsterHealth, currentPlayerHealth);
        reset();
    }else if (currentMonsterHealth <= 0 && currentPlayerHealth <= 0) {
        alert('You have a draw!');
        writeToLog(LOG_EVENT_GAME_OVER, 'A DRAW', currentMonsterHealth, currentPlayerHealth);
        reset();
    }
}

function attackMonster(mode) {
    const maxDamage = mode === 'MODE_ATTACK' ? ATTACK_VALUE : STRONG_ATTACK_VALUE;
    const logEvent = mode === 'MODE_ATTACK' ? LOG_EVENT_PLAYER_ATTACK : LOG_EVENT_PLAYER_STRONG_ATTACK;
    const damage = dealMonsterDamage(maxDamage);
    currentMonsterHealth -= damage;
    writeToLog(logEvent, damage, currentMonsterHealth, currentPlayerHealth);
    endRound();
}

function attackHandler() {
    attackMonster('MODE_ATTACK');
}
function strongAttackHandler() {
    attackMonster('MODE_STRONG_ATTACK');
}
function healPlayerHandler() {
    let healValue;
    if (currentPlayerHealth >= choosenMaxLife - HEAL_VALUE) {
        alert("You can't heal to more than your max initial health.");
        healValue = choosenMaxLife - currentPlayerHealth;
    } else {
        healValue = HEAL_VALUE;
    }
    increasePlayerHealth(healValue);
    currentPlayerHealth += healValue;
    writeToLog(LOG_EVENT_PLAYER_HEAL, healValue, currentMonsterHealth, currentPlayerHealth);
    endRound();
}

function printLogHandler() {
    for (let i = 0; i < 3; i++) {
        console.log('------------------');
    }
    let j = 0;
    do {
        console.log(battleLog[j]);
        j++;
    } while (j < battleLog.length);
    let i = 0;
    for (const logEntry of battleLog) {
        if((!lastLoggedEntry && lastLoggedEntry !== 0) || lastLoggedEntry < i){
            console.log(`#${i}`);
            for (const key in logEntry) {
                console.log(`${key} => ${logEntry[key]}`);

        }
        lastLoggedEntry = i;
        break;
    }
    i++;
}
}

attackBtn.addEventListener('click', attackHandler);
strongAttackBtn.addEventListener('click', strongAttackHandler);
healBtn.addEventListener('click', healPlayerHandler);
logBtn.addEventListener('click', printLogHandler);