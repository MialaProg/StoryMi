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
var StorySaves = [];
function saveStory(name = 'DefaultSave') {
    const saveData = {
        name: name,
        choices: copy(Story.choices),
        theme: StoryMiInterface.theme,
        config: copy(StoryMiInterface.config),
        colors: copy(StoryMiInterface.colors),
        chars: copy(StoryMiInterface.chars),
        html: document.getElementById('chat-body').innerHTML,
        date: new Date(),
        storyName: Story.name,
        chap: Story.chap,
        i: Story.i,
        actualCharID: Story.actualCharID
    };
    
    // Check if the save already exists (same choices)
    const existingIndex = StorySaves.findIndex(save =>
        JSON.stringify(save.choices) === JSON.stringify(saveData.choices)
    );
    if (existingIndex !== -1) return;  

    StorySaves.push(saveData);
    localStorage.setItem('StoryMiSaves', JSON.stringify(StorySaves));
    console.log('Story saved:', saveData);
    
}
function restoreStory(saveIndex) {
    if (saveIndex < 0 || saveIndex >= StorySaves.length) {
        console.error('Invalid save index:', saveIndex);
        return;
    }
    const saveData = StorySaves[saveIndex];
    Story.choices = copy(saveData.choices);
    Story.i = saveData.i - 1;
    Story.actualCharID = saveData.actualCharID;
    Story.chap = saveData.chap;
    StoryMiInterface.theme = saveData.theme;
    StoryMiInterface.config = copy(saveData.config);
    StoryMiInterface.colors = copy(saveData.colors);
    StoryMiInterface.chars = copy(saveData.chars);
    StoryMiInterface.themeUpdate();
    document.getElementById('chat-body').innerHTML = saveData.html;
    console.log('Story restored from save:', saveData);
}
function setScroll(top, height) {
    StoryMiInterface.body.scrollTop = parseInt(top, 10);
    StoryMiInterface.body.style.scrollHeight = height + 'px';
    console.log('Restored chat scroll position:', top, height);
}
function loadLocalStorage() {
    // Restore saves
    const savedData = localStorage.getItem('StoryMiSaves');
    if (savedData) {
        StorySaves = JSON.parse(savedData);
        console.log('Loaded saves from localStorage:', StorySaves);
        restoreStory(StorySaves.length - 1); // Restore the last save
    } else {
        console.log('No saves found in localStorage.');
    }

    // Restore scroll position after an AnimationFrame
    requestAnimationFrame(() => {
        const chatBody = document.getElementById('chat-body');
        if (chatBody) {
            const scrollTop = localStorage.getItem('chatScrollTop');
            const scrollHeight = localStorage.getItem('chatScrollHeight');
            if (scrollTop && scrollHeight) {
                setScroll(scrollTop, scrollHeight);
                console.log('Restored chat scroll position from localStorage:', scrollTop, scrollHeight);
            } else {
                console.log('No previous scroll position found.');
            }
        }

        // Save the scrolling state
        setInterval(() => {
            const chatBody = StoryMiInterface.body;
            if (chatBody) {
                const scrollTop = chatBody.scrollTop;
                const scrollHeight = chatBody.scrollHeight;
                localStorage.setItem('chatScrollTop', scrollTop);
                localStorage.setItem('chatScrollHeight', scrollHeight);
                console.log('>Saved scroll pos')
            }
        }, 5000);
    });

}
function saveOnComputer() {
    const saveData = {
        saves: StorySaves,
        scrollInfo: {
            top: document.getElementById('chat-body').scrollTop,
            height: document.getElementById('chat-body').scrollHeight
        }
    };
    const blob = new Blob([JSON.stringify(saveData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${Story.name}_save.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
function loadFromComputer() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.style.display = 'none';
    document.body.appendChild(input);

    input.onchange = (event) => {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.saves && Array.isArray(data.saves)) {
                    StorySaves = data.saves;
                    restoreStory(StorySaves.length - 1);
                }
                if (data.scrollInfo) {
                    setScroll(data.scrollInfo.top, data.scrollInfo.height);
                }
                console.log('Loaded save from computer:', data);
            } catch (err) {
                console.error('Failed to load save:', err);
                alert('Invalid save file.');
            }
        };
        reader.readAsText(file);
    };

    input.click();
    document.body.removeChild(input);
}

var StoryMiMetaData, StoryMiMetaDataJSLoaded;
var Story = {
    name: 'lcsm',
    tags: {},
    choices: {},
    db: [],
    i: -1,
    chap: 'Save'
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

    loadLocalStorage();

    while (true) {
        if (Story.i >= Story.db.length){
            await wait(() => Story.i < Story.db.length);
        }
        Story.i++;
        try {
            let line = Story.db[Story.i].trim();
            if (line.startsWith('!!')) {
                saveStory(Story.chap+' - '+Story.i);
                const choiceID = line.substring(2).toLowerCase();
                const choices = [];
                while (Story.i < Story.db.length) {
                    Story.i++;
                    line = Story.db[Story.i].trim();
                    if (line.startsWith('!!')) break;
                    choices.push(line);
                }
                StoryMiInterface.addChoices(choices);
                const thisI = Story.i;
                await wait(() => {return StoryMiInterface.itemChoiced || Story.i !== thisI;});
                if (thisI == Story.i) Story.choices[choiceID] = StoryMiInterface.itemChoiced;
                continue;
            }
            if (line.startsWith('!')) {
                Story.actualCharID = line.substring(1).toLowerCase();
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
                        Story.i = Story.tags[line[2]] || Story.i;
                        break;
                    case 'if':
                        if (Story.choices[line[2]] == line[3]) Story.i = Story.tags[line[4]] || Story.i;
                        break;
                }
                continue;
            }
            StoryMiInterface.addMsg(line, Story.actualCharID);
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