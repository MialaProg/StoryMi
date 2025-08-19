
StoryMiMetaData = {
    init: () => {

        StoryMiInterface.addChar({
            name: 'Cléo',
            side: 'right'
        });
        StoryMiInterface.addChar({
            name: '?',
            side: 'right'
        });


        StoryMiInterface.addChar({
            name: 'Noa',
            side: 'left'
        });
        StoryMiInterface.addChar({
            name: 'Père',
            side: 'left'
        });

        Story.user = '?';
        Story.chap = 'Prologue';
        
    },
    chap1: () => {
        Story.user = 'Cléo';
        Story.chap = 'Chapitre 1';
    }
};






StoryMiMetaDataJSLoaded = true;