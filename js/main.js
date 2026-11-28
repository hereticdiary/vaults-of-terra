// Добавь ID ролика YouTube. Пример: youtube.com/watch?v=ABC123 → ABC123
const YOUTUBE_VIDEO_ID = "";
const shell=document.getElementById("video-shell");
if(YOUTUBE_VIDEO_ID&&shell){const frame=document.createElement("iframe");frame.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(YOUTUBE_VIDEO_ID);frame.title="Видеорецензия «Крипты Терры»";frame.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";frame.allowFullscreen=true;shell.replaceChildren(frame);}