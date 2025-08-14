const apiKey = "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"; // 🔑 INSERT your Groq API key here

const backgrounds = {
  happy: "url('https://wallpaperaccess.com/full/6497346.jpg')",
  sad: "url('https://wallpaperaccess.com/full/25206.jpg')",
  angry: "url('https://wallpaperaccess.com/full/249521.jpg')",
  relaxed: "url('https://wallpaperaccess.com/full/4472246.jpg')"
};

async function getMoodContent(mood) {
  document.body.style.backgroundImage = backgrounds[mood] || "";

  const prompt = `
I want you to act as a music & quote recommender. Based on the user's mood "${mood}", suggest:

1. One beautiful **song** (Hindi or English) that suits this mood. Just the song title & artist.
2. One **inspirational quote** that uplifts or complements this emotion.

Only return:
Song: <Title> by <Artist>
Quote: "<Quote>" - <Author>
`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "llama3-70b-8192",
        messages: [{ role: "user", content: prompt }],
        temperature: 1.0
      })
    });

    const data = await response.json();
    const reply = data.choices[0].message.content;

    const songMatch = reply.match(/Song:\s*(.+)/i);
    const quoteMatch = reply.match(/Quote:\s*["“](.+?)["”]\s*-\s*(.+)/i);

    const song = songMatch ? songMatch[1].trim() : "Song not found.";
    const quote = quoteMatch ? `"${quoteMatch[1]}" - ${quoteMatch[2]}` : "Quote not found.";

    document.getElementById("song").innerText = song;
    document.getElementById("quote").innerText = quote;

    playSong(song);
  } catch (error) {
    console.error("Error:", error);
    document.getElementById("song").innerText = "Could not fetch song.";
    document.getElementById("quote").innerText = "Could not fetch quote.";
  }
}

function playSong(songTitle) {
  const query = encodeURIComponent(songTitle + " lyrics");
  const url = `https://www.youtube.com/embed?autoplay=1&loop=1&playlist=${query}`;
  const player = document.getElementById("player");

  // Embeds a YouTube search (or iframe could be improved to embed real video)
  player.src = `https://www.youtube.com/results?search_query=${query}`;
  player.style.display = "block";
  player.width = "0";
  player.height = "0";
}
