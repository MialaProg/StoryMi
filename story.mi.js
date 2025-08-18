// MV1.1 StoryMi 
// from MV1.0 EDDG

// -M
function libLoaded(libname) {
    try {
        return eval(libname + 'JSLoaded');
    } catch (e) {
        return;
    }
}

/**
 * Attend qu'une condition soit remplie en vérifiant à intervalles réguliers
 * @param {function} condition - Fonction à tester qui retourne une valeur truthy quand prête
 * @param {number} [interval=100] - Intervalle de vérification en millisecondes
 * @param {number} [timeout=10000] - Délai maximum d'attente en millisecondes
 * @returns {Promise<any>} Promesse résolue avec la valeur retournée par la condition
 * @throws {Error} Si le timeout est atteint ou si la condition lève une erreur
 * 
 * @example
 * // Attendre un élément DOM
 * const button = await wait(() => document.querySelector('#submit-btn'));
 * 
 * @example
 * // Attendre une valeur spécifique avec vérification
 * const data = await wait(
 *   () => api.data?.status === 'ready' ? api.data : null,
 *   200,
 *   5000
 * );
 */
function wait(condition, interval = 100, timeout = 10 ** 7) {
    return new Promise((resolve, reject) => {
        let intervalId;
        const timeoutId = setTimeout(() => {
            clearInterval(intervalId);
            reject(new Error(`Timeout after ${timeout}ms`));
        }, timeout);

        const check = () => {
            try {
                const result = condition();
                if (result) {
                    clearTimeout(timeoutId);
                    clearInterval(intervalId);
                    resolve(result);
                }
            } catch (error) {
                clearTimeout(timeoutId);
                clearInterval(intervalId);
                reject(error);
            }
        };

        check(); // Premier check immédiat
        intervalId = setInterval(check, interval);
    });
}

// Code
var StoryMiMetaData, StoryMiMetaDataJSLoaded;
var Story = {
    name: 'lcsm',
    tags: {},
    choices: {},
    db: []
};
async function initMain() {
    await wait(() => libLoaded('Tools'));
    console.log('Loaded: Tools');

    const customScript = document.createElement('script');
    customScript.src = './data/' + Story.name + '.mi.js';
    customScript.async = true;
    document.head.appendChild(customScript);

    let storyDb = await getDb('./data/' + Story.name + '.mi.md');
    if (!storyDb) {
        alert('Error 404.74');
        return;
    }
    Story.db = storyDb.split('\n');

    // Scan the db
    for (let i = 0; i < Story.db.length; i++) {
        if (Story.db[i].startsWith('.')) {
            Story.tags[Story.db[i].substring(1).toLowerCase()] = i;
        }
    }


    await wait(() => libLoaded('StoryMiI'));
    StoryMiInterface.init();
    console.log('Interface loaded');

    await wait(() => libLoaded('StoryMiMetaData'));
    console.log('Loaded: Custom');

    let actualCharID;
    for (let i = 0; i < Story.db.length; i++) {
        try {
            let line = Story.db[i].trim();
            if (line.startsWith('!!')) {
                const choiceID = line.substring(2).toLowerCase();
                const choices = [];
                while (i < Story.db.length) {
                    i++;
                    line = Story.db[i].trim();
                    if (line.startsWith('!!')) break;
                    choices.push(line);
                }
                StoryMiInterface.addChoices(choices);
                await wait(() => StoryMiInterface.itemChoiced);
                Story.choices[choiceID] = StoryMiInterface.itemChoiced;
                continue;
            }
            if (line.startsWith('!')) {
                actualCharID = line.substring(1).toLowerCase();
                continue;
            }
            if (line.startsWith('::')) {
                StoryMiMetaData[line.substring(2).toLowerCase()]();
                continue;
            }
            if (line.startsWith('.')) continue;
            if (line.startsWith(':')) {
                line = line.toLowerCase().split(':');
                switch (line[1]) {
                    case 'goto':
                        i = Story.tags[line[2]] || i;
                        break;
                    case 'if':
                        if (Story.choices[line[2]] == line[3]) i = Story.tags[line[4]] || i;
                        break;
                }
                continue;
            }
            StoryMiInterface.addMsg(line, actualCharID);
        } catch (e) {
            console.error(e);
        }
    }
}


// M

console.log('Main:init...');
var devFast = false;
document.addEventListener("DOMContentLoaded", function () {
    console.log('Doc loaded');
    initMain();
});


var MainJSLoaded = true;