const ytdl = require("@distube/ytdl-core");

async function getPlaybackUrl(videoUrl) {
  // Get full video info
  const info = await ytdl.getInfo(videoUrl);

  // Get all available formats
  const formats = info.formats;

  // Pick best format with both video + audio
  const best = ytdl.chooseFormat(formats, { quality: "highestvideo" });

  return {
    title: info.videoDetails.title,
    url: best.url,          // ← direct playback URL
    quality: best.qualityLabel,
    mimeType: best.mimeType,
  };
}

// Usage
getPlaybackUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")
  .then(result => console.log(result))
  .catch(err => console.error(err));