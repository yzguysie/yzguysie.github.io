// https://stackoverflow.com/questions/3452546/how-do-i-get-the-youtube-video-id-from-a-url
export function getYoutubeIdFromUrl(url) {
    return url.match(
        /.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/,
    )?.[1] ?? '';
}

export function embed(video) {
    return `https://www.youtube.com/embed/${extractYouTubeIdAndParams(video)}`;
}

export function localize(num) {
    return num.toLocaleString(undefined, { minimumFractionDigits: 3 });
}

export function getThumbnailFromId(id) {
    return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
}

// https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
export function shuffle(array) {
    let currentIndex = array.length, randomIndex;

    // While there remain elements to shuffle.
    while (currentIndex != 0) {
        // Pick a remaining element.
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // And swap it with the current element.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex],
            array[currentIndex],
        ];
    }

    return array;
}

function extractYouTubeIdAndParams(urlString) {
  const url = new URL(urlString);
  const params = new URLSearchParams(url.search);
  let videoId = '';

  // 1. Extract the 11-character ID based on URL structure
  if (url.hostname.includes('youtu.be')) {
    videoId = url.pathname.slice(1);
  } else if (url.pathname.startsWith('/watch')) {
    videoId = params.get('v');
    params.delete('v'); // Remove 'v' so only extra parameters remain
  } else if (
    url.pathname.startsWith('/embed/') ||
    url.pathname.startsWith('/shorts/') ||
    url.pathname.startsWith('/live/')
  ) {
    videoId = url.pathname.split('/')[2];
  }

  // Optional: Convert standard watch timestamp 't' to embed 'start' parameter
  if (params.has('t')) {
    const startTime = params.get('t').replace('s', '');
    params.set('start', startTime);
    params.delete('t');
  }

  const remainingParams = params.toString();
  return remainingParams ? `${videoId}?${remainingParams}` : videoId;
}
