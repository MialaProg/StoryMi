var StoryMiInterface = {

    theme: 'dark',

    config: {
        button: {
            icon: '📖',
            settings: '⚙️',
            bg: {
                light: '#65cdf0ff', // bleu clair océan
                dark: '#16425aff',  // bleu profond
            },
            over: {
                dark: '#3bb9e3', // bleu clair océan
                light: '#145374', // bleu profond
            }
        },
    },

    colors: {
        sys: {
            light: '#b3e6e6', // turquoise pâle
            dark: '#2d5d85ff'   // bleu nuit
        },
        text: {
            dark: '#e0f7fa',  // bleu très clair
            light: '#0c2d48'  // bleu nuit
        },
        body: {
            dark: '#145374',  // bleu profond
            light: '#b3e6e6'  // turquoise pâle
        },
        bg: {
            light: '#d0f4f7', // bleu très pâle
            dark: '#0c2d48',  // bleu nuit
            image: null
        }
    },

    chars: {},

    init: (target = '#StoryMiInterface') => {
        StoryMiInterface.HTMLE = document.querySelector(target);
        StoryMiInterface.HTMLE.classList.add('chat-wrapper');
        StoryMiInterface._createHTML();
        StoryMiInterface.themeUpdate();
    },

    _addCSS: (CSS) => {
        const style = document.createElement('style');
        style.textContent = CSS;
        document.head.appendChild(style);
    },

    _createHTML: () => {
        const container = document.createElement('div');
        container.className = 'chat-container';

        const body = document.createElement('div');
        body.className = 'chat-body';
        body.id = 'chat-body';
        container.appendChild(body);

        const btn = document.createElement('button');
        btn.className = 'settings-btn';
        btn.innerHTML = StoryMiInterface.config.button.icon;
        btn.onclick = () => StoryMiInterface._toggleModal();
        container.appendChild(btn);

        StoryMiInterface.HTMLE.innerHTML = '';
        StoryMiInterface.HTMLE.appendChild(container);
        StoryMiInterface.body = body;

        StoryMiInterface._createModal();
        StoryMiInterface._addCSS(`
            body {
                color: var(--text);
                margin:0; padding:0; 
                background: var(--body);
                font-family: Noto Sans;
            }

          .chat-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            background: var(--bg);
          }

          .chat-container {
            width: 100%;
            max-width: 500px;
            height: 95svh;
            border-radius: 18px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            position: relative;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
          }

          .chat-body {
            flex: 1;
            overflow-y: auto;
            padding: 16px;
            display: flex;
            flex-direction: column;
            scroll-behavior: smooth;
            background: var(--body);
          }

          .message-block {
            display: flex;
            margin-bottom: 10px;
            align-items: flex-start;
            animation: bubbleIn 0.4s ease;
            max-width: 85%;
          }

          .message-block.left {
            align-self: flex-start;
            flex-direction: row;
          }

          .message-block.right {
            align-self: flex-end;
            flex-direction: row-reverse;
          }

          .avatar {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            margin: 0 8px;
          }

          .msg-content {
            padding: 10px 14px;
            border-radius: 18px;
            display: flex;
            flex-direction: column;
          }

          .name {
            font-weight: bold;
            margin-bottom: 4px;
          }

          .msg-text {
            word-wrap: break-word;
          }

          .system {
            align-self: center;
            padding: 8px 14px;
            border-radius: 18px;
            margin: 8px 0;
            text-align: center;
            animation: bubbleIn 0.4s ease;
          }

          .choice-block {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 10px 0;
            justify-content: center;
          }

          .choice-block button {
            padding: 8px 12px;
            border: none;
            border-radius: 18px;
            cursor: pointer;
            transition: background-color 0.3s ease;
            color: var(--text);
            font-size: 15px;
          }

          .settings-btn {
            position: absolute;
            top: 12px;
            right: 12px;
            border: none;
            border-radius: 50%;
            width: 36px;
            height: 36px;
            font-size: 18px;
            cursor: pointer;
          }

          .modal {
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            background: rgba(0,0,0,0.5);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 100;
          }

          .modal.show {
            display: flex;
          }

          .modal-content {
            background: var(--body);
            padding: 20px;
            border-radius: 14px;
            min-width: 280px;
            max-width: 90%;
            animation: bubbleIn 0.3s ease;
            max-height: 80vh;
            overflow: scroll;
          }

          @keyframes bubbleIn {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
        `);
    },

    _createModal: () => {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'chat-settings';
        modal.onclick = (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        };

        const content = document.createElement('div');
        content.className = 'modal-content';
        content.innerHTML = `
            <h3>Choisir un thème</h3>
            <label><input type="radio" name="theme" value="light"> Clair</label><br>
            <label><input type="radio" name="theme" value="dark"> Sombre</label>
            <br><br>
            <button onclick="saveOnComputer();">Sauvegarder</button>
            <button onclick="loadFromComputer();">Restaurer</button>
            <br>
            <button onclick="if(confirm('Réinitialiser toutes les sauvegardes ?')) { window.StorySaves = []; localStorage.removeItem('StoryMiSaves'); location.reload();}">Réinitialiser sauvegardes</button>
            <br><br>
            <div id="story-saves-list" style="margin-top:16px;">
                <h4>Sauvegardes: </h4>
                <ul id="story-saves-ul" style="padding-left:18px;"></ul>
            </div>
            <br><br>
            <button onclick="document.getElementById('chat-settings').classList.remove('show')">Fermer</button>
        `;

        // updateStorySavesList
        function updateStorySavesList() {
            const saves = window.StorySaves || [];
            const ul = document.getElementById('story-saves-ul');
            if (!ul) return;
            console.log('Update chaps')
            ul.innerHTML = '';
            saves.forEach((save, idx) => {
                const li = document.createElement('li');
                li.textContent = save.name || "Sauvegarde" + (idx + 1);
                li.style.cursor = 'pointer';
                li.onclick = () => {
                    restoreStory(idx);
                    StoryMiInterface.body.scrollTop = StoryMiInterface.body.scrollHeight;
                };
                ul.appendChild(li);
            });
        }
        setInterval(updateStorySavesList, 1000);

        modal.appendChild(content);
        document.body.appendChild(modal);

        content.querySelectorAll('input[name="theme"]').forEach(input => {
            input.onclick = () => StoryMiInterface.themeUpdate(input.value);
        });
    },

    _toggleModal: () => {
        document.getElementById('chat-settings').classList.toggle('show');
    },

    themeUpdate: (mode) => {
        StoryMiInterface.theme = mode || StoryMiInterface.theme;

        StoryMiInterface.colors.btnBg = StoryMiInterface.config.button.bg;
        StoryMiInterface.colors.btnOver = StoryMiInterface.config.button.over;


        Object.keys(StoryMiInterface.colors).forEach(key => {
            document.documentElement.style.setProperty(
                '--' + key,
                StoryMiInterface.colors[key][StoryMiInterface.theme]
            )
        });
    },

    defaultChar: {
        id: 'default',
        name: 'Character',
        side: 'left',
        img: 'https://randomuser.me/api/portraits/lego/2.jpg',
        color: {
            light: '#babff1ff',
            dark: '#1b3266ff'
        }

    },

    addChar: (char) => {
        char.id = char.id || char.name.toLowerCase();
        const newChar = Object.assign({}, StoryMiInterface.defaultChar, char || {});


        StoryMiInterface.colors['char-' + newChar.id] = newChar.color;
        StoryMiInterface.chars[newChar.id] = newChar;
    },

    lastWriter: 'none',
    lastMsgBody: undefined,

    createMsg: (msg, charID) => {
        StoryMiInterface.lastWriter = charID;
        if ([undefined, '', 'sys', null].includes(charID)) {
            const sys = document.createElement('div');
            sys.className = 'system';
            sys.style.backgroundColor = 'var(--sys)';
            sys.innerHTML = markdownToHtml(msg);
            StoryMiInterface.body.appendChild(sys);
            StoryMiInterface.lastMsgBody = sys;
        } else {
            const char = StoryMiInterface.chars[charID.toLowerCase()];

            const block = document.createElement('div');
            block.className = `message-block ${char.side}`;

            const avatar = document.createElement('img');
            avatar.className = 'avatar';
            avatar.src = char.img;

            const content = document.createElement('div');
            content.className = 'msg-content';

            // Escape special characters in char.id for CSS variable usage
            const cssSafeId = char.id.replace(/[^a-zA-Z0-9_-]/g, '\\$&');
            content.style.backgroundColor = `var(--char-${cssSafeId})`;

            const name = document.createElement('div');
            name.className = 'name';
            name.textContent = char.name;

            const text = document.createElement('div');
            text.className = 'msg-text';
            text.innerHTML = markdownToHtml(msg);

            StoryMiInterface.lastMsgBody = text;

            content.appendChild(name);
            content.appendChild(text);
            block.appendChild(avatar);
            block.appendChild(content);
            StoryMiInterface.body.appendChild(block);
        }

        // StoryMiInterface.body.scrollTop = StoryMiInterface.body.scrollHeight;

        StoryMiInterface.themeUpdate();
    },

    addMsg: (msg, charID) => {
        if (StoryMiInterface.lastWriter === charID && StoryMiInterface.lastMsgBody) {
            StoryMiInterface.lastMsgBody.innerHTML += '<br>' + markdownToHtml(msg);
            return;
        }

        StoryMiInterface.createMsg(msg, charID);
    },

    itemChoiced: 0,

    addChoices: (choicesArray) => {
        StoryMiInterface.itemChoiced = 0;
        const block = document.createElement('div');
        block.className = 'choice-block';

        choicesArray.forEach((choice, key) => {
            const btn = document.createElement('button');
            btn.innerHTML = markdownToHtml(choice);
            btn.style.backgroundColor = 'var(--btnBg)';
            btn.onmouseover = () => btn.style.backgroundColor = 'var(--btnOver)';
            btn.onmouseout = () => btn.style.backgroundColor = 'var(--btnBg)';
            btn.onclick = () => {
                StoryMiInterface.addMsg(choice, Story.user);
                block.remove();
                StoryMiInterface.itemChoiced = key + 1;
            };
            block.appendChild(btn);
        });

        StoryMiInterface.body.appendChild(block);
        // StoryMiInterface.body.scrollTop = StoryMiInterface.body.scrollHeight;
    }
}

var StoryMiIJSLoaded = true;