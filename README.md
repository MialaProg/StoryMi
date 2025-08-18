# StoryMi
A chat-like story engine with choices

You can use with mention of MialaProg in credits all files except files in the "data" folder.
Files in the "data" folder are the exclusive property of MialaProg.

Story-Engine:
::init // StoryMiMetaData.init()
! // Message système
*Bienvenue dans cette ville*
!Corail
Salut, comment ça va ?
!Océane
Très bien  et toi ?
!!B // Choix #B
Bien !
Moyen...
Pas top
!!
!Océane
:if:B:1:Cool // Si Choix #B Rep #1 goto #Cool
Ah bon !
C'est super triste !
:goto:end
.Cool // #Cool
Super
.end
!
Fin

 * Supported markdown features:
 * - Headers (#, ##, ###, ####, #####, ######)
 * - Bold (**text**)
 * - Italics (*text*)
 * - Inline code (`code`)
 * - Links ([text](url))
 * - Unordered lists (- item, * item)
 * - Paragraphs (lines not matching other elements)


