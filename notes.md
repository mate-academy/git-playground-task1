## I added del_all command to remove all notes 


 Uncommitted changes

  - notes.js: the ddddd line is removed, which fixes the crash. But the case label is now case "del_allxxxxxxxxxxx":.
    notes del_all no longer matches, so it falls through to the help text. This looks unintended.
	
Yes, claude could catch unintended change