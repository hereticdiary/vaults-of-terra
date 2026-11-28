// Временное видео для проверки вёрстки. После публикации рецензии замени ID.
const YOUTUBE_VIDEO_ID = "P2vXO_C-Dxc";
const shell=document.getElementById("video-shell");
if(YOUTUBE_VIDEO_ID&&shell){const frame=document.createElement("iframe");frame.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(YOUTUBE_VIDEO_ID)+"?rel=0&playsinline=1";frame.title="Видеорецензия «Крипты Терры»";frame.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";frame.allowFullscreen=true;shell.replaceChildren(frame);}