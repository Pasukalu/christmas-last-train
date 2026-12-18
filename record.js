(() => {
  "use strict";
  const root = document.getElementById("music");
  if (!root) return;
  const find = name => root.querySelector(".nw-ost-" + name);
  const audio = root.querySelector("#ostAudio");
  const seek = find("seek");
  const list = find("list");
  const label = find("label").querySelector("img");
  const status = find("status");
  const elapsed = find("elapsed");
  const total = find("total");
  const sides = [...root.querySelectorAll("[data-face]")];
  const toggle = find("switch");
  const stage = find("stage");
  const repeat = find("repeat");
  const pad = number => String(number).padStart(2, "0");
  const time = seconds => Math.floor(seconds / 60) + ":" + pad(Math.floor(seconds % 60));
  // Chinese cue names, original titles, audio paths, label artwork and rounded lengths
  // are from the local soundtrack. Metadata replaces the fallback duration on load.
  const tracks = [
    ["圣诞末班车", "The Last Christmas Train", "christmas-last-train", "01", 165],
    ["午夜北窗邮车", "Midnight Mail", "midnight-mail", "03", 240],
    ["留灯巷", "Leave a Light", "leave-a-light", "03", 110],
    ["三声敲门暗号", "Knock Three Times", "knock-three-times", "01", 150],
    ["北星台", "North Star", "north-star", "05", 123],
    ["午夜零点", "12:00 AM", "12-00-am", "05", 149],
    ["最后一封信", "The Last Letter", "the-last-letter", "03", 96],
    ["静静看雪", "Stay Until Snowfall", "stay-until-snowfall", "05", 113],
    ["雪夜铁轨", "Railway Ambience", "railway-ambience", "01", 105],
    ["圣诞风铃", "Christmas Bell Motif", "christmas-bell-motif", "03", 105]
  ].map(([cn, en, slug, cover, length], index) => ({
    cn, en, length, index,
    number:pad(index + 1),
    cover:"assets/img/album-" + cover + ".webp",
    url:"assets/audio/" + pad(index + 1) + "-" + slug + ".mp3"
  }));

  let current = 0;
  let face = 0;
  let requestedTime = null;
  let loading = false;

  function setTime(position = audio.currentTime) {
    const duration = !loading && Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration : tracks[current].length;
    const fraction = Math.min(1, Math.max(0, position / duration));
    seek.max = duration;
    seek.value = position;
    seek.style.setProperty("--ost-progress", (fraction * 100) + "%");
    seek.setAttribute("aria-valuetext", time(position) + " / " + time(Math.round(duration)));
    root.style.setProperty("--ost-angle", (18 + 23 * fraction) + "deg");
    elapsed.textContent = time(position);
    total.textContent = time(Math.round(duration));
  }
  function setPlaying() {
    const playing = !audio.paused && !audio.ended;
    const verb = playing ? "暂停" : "播放";
    toggle.setAttribute("aria-label", verb);
    stage.setAttribute("aria-label", verb + "唱片");
    root.classList.toggle("is-playing", playing);
    const active = list.querySelector('[aria-current="true"]');
    if (active) active.setAttribute("aria-label", verb + " " + tracks[current].cn);
  }
  function showFace(index) {
    face = index;
    sides.forEach((button,i) => button.setAttribute("aria-pressed", String(face === i)));
    list.innerHTML = tracks.slice(5 * face, 5 * face + 5).map(t => `
      <li>
        <button type="button" class="nw-ost-track" data-track="${t.index}"
          aria-current="${current === t.index}" aria-label="播放 ${t.cn}">
          <span class="nw-ost-n">${t.number}<i></i><i></i><i></i><i></i></span>
          <span class="nw-ost-track-name">${t.cn}<small lang="en">${t.en}</small></span>
          <time>${time(t.length)}</time>
        </button>
      </li>`).join("");
    setPlaying();
  }
  function displayTrack() {
    const track = tracks[current];
    status.textContent = track.number + "　" + track.cn;
    label.src = track.cover;
    setTime(requestedTime ?? audio.currentTime);
  }
  async function play() {
    const selection = current;
    try {
      if (audio.error) audio.load();
      displayTrack();
      await audio.play();
    } catch (err) {
      if (current !== selection || err.name === "AbortError") return;
      status.textContent = "暂时无法播放，请重试";
      setPlaying();
    }
  }
  function togglePlayback() {
    if (audio.paused) return play();
    audio.pause();
  }
  function choose(index) {
    current = (index + tracks.length) % tracks.length;
    requestedTime = null;
    loading = true;
    audio.src = tracks[current].url;
    showFace(Math.floor(current / 5));
    return play();
  }

  sides.forEach((button, index) => button.addEventListener("click", () => showFace(index)));
  list.addEventListener("click", event => {
    const next = event.target.closest("[data-track]");
    if (!next) return;
    const index = Number(next.dataset.track);
    if (index === current) return togglePlayback();
    const restoreFocus = document.activeElement === next;
    choose(index);
    if (restoreFocus) list.querySelector('[aria-current="true"]').focus({preventScroll:true});
  });
  stage.addEventListener("click", togglePlayback);
  toggle.addEventListener("click", togglePlayback);
  find("prev").addEventListener("click", () => choose(current - 1));
  find("next").addEventListener("click", () => choose(current + 1));
  repeat.addEventListener("click", () => {
    audio.loop = !audio.loop;
    repeat.setAttribute("aria-pressed", String(audio.loop));
  });
  seek.addEventListener("input", () => {
    const seconds = Number(seek.value);
    if (loading || audio.readyState < 1) requestedTime = seconds;
    else audio.currentTime = seconds;
    setTime(seconds);
  });
  audio.addEventListener("loadedmetadata", () => {
    loading = false;
    if (requestedTime !== null) {
      audio.currentTime = requestedTime;
      requestedTime = null;
    }
    setTime();
  });
  audio.addEventListener("timeupdate", () => {
    if (!loading && requestedTime === null) setTime();
  });
  audio.addEventListener("ended", () => choose(current + 1));
  audio.addEventListener("play", setPlaying);
  audio.addEventListener("pause", setPlaying);
  audio.addEventListener("error", () => {
    status.textContent = "暂时无法播放，请重试";
    setPlaying();
  });
  window.toggleOST = togglePlayback;
  showFace(face);
  displayTrack();
})();
