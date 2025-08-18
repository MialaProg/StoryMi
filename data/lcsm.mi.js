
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
        
    },
    chap1: () => {Story.user = 'Cléo';}
};






StoryMiMetaDataJSLoaded = true;