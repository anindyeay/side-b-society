const SUPABASE_URL = 'https://urcpvquhypaulnregqvy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_NE8Y3eWxhx6FJJBRyL1XvQ_veGnrNdv';

const ANINDYA_SONGS_CATALOG = {
  happy: [
    ['Sunday Best', 'Surfaces'], ['Walking on Sunshine', 'Katrina and the Waves'], ['Good as Hell', 'Lizzo'],
    ['Levitating', 'Dua Lipa'], ['Put Your Records On', 'Corinne Bailey Rae'], ['Golden', 'Harry Styles'],
    ['Best Day of My Life', 'American Authors'], ['Lovely Day', 'Bill Withers'], ['I Ain’t Worried', 'OneRepublic'],
    ['Can’t Stop the Feeling!', 'Justin Timberlake'], ['Unwritten', 'Natasha Bedingfield'], ['Shake It Off', 'Taylor Swift'],
    ['Paper Rings', 'Taylor Swift'], ['Love On Top', 'Beyoncé'], ['Pocketful of Sunshine', 'Natasha Bedingfield'],
    ['Adventure of a Lifetime', 'Coldplay'], ['Good Time', 'Owl City & Carly Rae Jepsen'], ['Everywhere', 'Fleetwood Mac'],
    ['Dance the Night', 'Dua Lipa'], ['A Sky Full of Stars', 'Coldplay']
  ],
  sad: [
    ['The Night We Met', 'Lord Huron'], ['Another Love', 'Tom Odell'], ['when the party’s over', 'Billie Eilish'],
    ['drivers license', 'Olivia Rodrigo'], ['traitor', 'Olivia Rodrigo'], ['ceilings', 'Lizzy McAlpine'],
    ['All I Want', 'Kodaline'], ['Skinny Love', 'Bon Iver'], ['exile', 'Taylor Swift ft. Bon Iver'],
    ['Somebody Else', 'The 1975'], ['Let Her Go', 'Passenger'], ['Liability', 'Lorde'],
    ['i love you', 'Billie Eilish'], ['Glimpse of Us', 'Joji'], ['Heather', 'Conan Gray'],
    ['The Scientist', 'Coldplay'], ['Jealous', 'Labrinth'], ['Before You Go', 'Lewis Capaldi'],
    ['To Build a Home', 'The Cinematic Orchestra'], ['Happier Than Ever', 'Billie Eilish']
  ],
  calm: [
    ['Bloom', 'The Paper Kites'], ['Holocene', 'Bon Iver'], ['Cherry Wine (Live)', 'Hozier'],
    ['Pink + White', 'Frank Ocean'], ['Coffee', 'beabadoobee'], ['Best Part', 'Daniel Caesar ft. H.E.R.'],
    ['Moon Song', 'Phoebe Bridgers'], ['Sparks', 'Coldplay'], ['Heartbeats', 'José González'],
    ['Like Real People Do', 'Hozier'], ['Japanese Denim', 'Daniel Caesar'], ['Mystery of Love', 'Sufjan Stevens'],
    ['Come Away With Me', 'Norah Jones'], ['Nothing’s Gonna Hurt You Baby', 'Cigarettes After Sex'], ['K', 'Cigarettes After Sex'],
    ['Anchor', 'Novo Amor'], ['re: Stacks', 'Bon Iver'], ['Rivers and Roads', 'The Head and the Heart'],
    ['A Walk', 'Tycho'], ['Sunsetz', 'Cigarettes After Sex']
  ],
  energetic: [
    ['Blinding Lights', 'The Weeknd'], ['Physical', 'Dua Lipa'], ['Don’t Start Now', 'Dua Lipa'],
    ['Titanium', 'David Guetta ft. Sia'], ['Run the World (Girls)', 'Beyoncé'], ['Industry Baby', 'Lil Nas X & Jack Harlow'],
    ['POWER', 'Kanye West'], ['Believer', 'Imagine Dragons'], ['Can’t Hold Us', 'Macklemore & Ryan Lewis'],
    ['Pump It', 'The Black Eyed Peas'], ['Mr. Brightside', 'The Killers'], ['Misery Business', 'Paramore'],
    ['good 4 u', 'Olivia Rodrigo'], ['Stronger', 'Britney Spears'], ['Rain on Me', 'Lady Gaga & Ariana Grande'],
    ['Heads Will Roll (A-Trak Remix)', 'Yeah Yeah Yeahs'], ['Starships', 'Nicki Minaj'], ['Runaway Baby', 'Bruno Mars'],
    ['Shut Up and Dance', 'WALK THE MOON'], ['Wake Me Up', 'Avicii']
  ],
  romantic: [
    ['Until I Found You', 'Stephen Sanchez'], ['Lover', 'Taylor Swift'], ['Kiss Me', 'Sixpence None the Richer'],
    ['Adore You', 'Harry Styles'], ['Just the Way You Are', 'Bruno Mars'], ['Yellow', 'Coldplay'],
    ['Those Eyes', 'New West'], ['I Like Me Better', 'Lauv'], ['Daylight', 'Taylor Swift'],
    ['Like I’m Gonna Lose You', 'Meghan Trainor ft. John Legend'], ['Best Part', 'Daniel Caesar ft. H.E.R.'],
    ['Glue Song', 'beabadoobee'], ['Can’t Help Falling in Love', 'Elvis Presley'], ['Enchanted', 'Taylor Swift'],
    ['I Get to Love You', 'Ruelle'], ['Sweet Creature', 'Harry Styles'], ['Beyond', 'Leon Bridges'],
    ['Turning Page', 'Sleeping At Last'], ['Fallin’ All in You', 'Shawn Mendes'], ['L-O-V-E', 'Nat King Cole']
  ],
  confident: [
    ['Confident', 'Demi Lovato'], ['Good as Hell', 'Lizzo'], ['Flowers', 'Miley Cyrus'],
    ['About Damn Time', 'Lizzo'], ['Run the World (Girls)', 'Beyoncé'], ['Boss Bitch', 'Doja Cat'],
    ['Woman', 'Doja Cat'], ['7 rings', 'Ariana Grande'], ['IDGAF', 'Dua Lipa'],
    ['Sorry Not Sorry', 'Demi Lovato'], ['Pretty Girl Rock', 'Keri Hilson'], ['Level Up', 'Ciara'],
    ['Salute', 'Little Mix'], ['Break My Soul', 'Beyoncé'], ['Stronger (What Doesn’t Kill You)', 'Kelly Clarkson'],
    ['Fighter', 'Christina Aguilera'], ['Roar', 'Katy Perry'], ['Good 4 U', 'Olivia Rodrigo'],
    ['Look What You Made Me Do', 'Taylor Swift'], ['Unstoppable', 'Sia']
  ]
};

const ANINDYA_I18N = {
  en: {
    nav_home: 'Home', nav_about: 'Our story', nav_playlists: 'Playlists', nav_mood: 'Mood Matcher',
    nav_discover: 'Discover', nav_journal: 'Journal', nav_submit: 'Submit a song', nav_contact: 'Contact',
    hero_eyebrow: 'A LITTLE CORNER FOR MUSIC PEOPLE',
    hero_title: 'Some songs just<br><em>feel like you.</em>',
    hero_intro: 'A place where we find our next repeat, keep the songs that mean something, and share a little piece of our world.',
    hero_btn: 'Explore the playlists', hero_link: 'Get to know us',
    scribble_one: 'press play<br>and stay awhile', scribble_two: 'est. for the love of sound',
    side_note: 'SCROLL TO EXPLORE — 001',
    about_eyebrow: '01 / OUR STORY', about_title: "Not just music.<br><em>It's a feeling.</em>",
    about_p1: 'Side B Society is an independent music corner made for curious listeners. We collect songs for slow mornings, long rides, late-night thoughts, and all the little moments in between.',
    about_p2: "No perfect taste required. Just bring your ears, your stories, and a song you can't stop playing.",
    about_link: 'Share a song with us', about_stamp: 'GOOD<br>SONGS<br>GOOD<br>COMPANY',
    pl_eyebrow: '02 / THE LISTENING ROOM', pl_title: 'A playlist for<br><em>every little mood.</em>',
    pl_blurb: "Pick a feeling. We'll bring the soundtrack.",
    pl1_type: 'SOFT & SUNNY', pl1_desc: 'For coffee, open windows, and nowhere to rush.',
    pl2_type: 'ON THE WAY', pl2_desc: 'For long roads and singing the wrong lyrics.',
    pl3_type: 'AFTER HOURS', pl3_desc: 'For thoughts that only show up after midnight.',
    pl_play: 'Play playlist',
    mood_eyebrow: '03 / MOOD MATCHER', mood_title: 'How are you<br><em>feeling today?</em>',
    mood_desc: "Pick a mood and we'll find 10 songs for it. Not quite your vibe? Shuffle another 10.",
    m_happy: '☀ Happy', m_happy_sub: 'Bright, feel-good songs',
    m_sad: '☁ Sad', m_sad_sub: 'For the softer days',
    m_calm: '〰 Calm', m_calm_sub: 'Slow down and breathe',
    m_energetic: '✳ Energetic', m_energetic_sub: 'Get up and move',
    m_romantic: '♡ Romantic', m_romantic_sub: 'All the butterflies',
    m_confident: '↗ Confident', m_confident_sub: 'Main-character energy',
    mood_shuffle: 'Shuffle 10 more ↻',
    mood_note: "Song links open Spotify search results. Daily picks refresh automatically; shuffle gives us another set without repeating songs until the mood's collection runs out.",
    mood_loading: 'Finding our soundtrack...',
    mood_listen: 'Listen ↗',
    mood_daily_head: (m) => `TODAY'S ${m.toUpperCase()} PICKS`,
    mood_shuffle_head: (m, n) => `ANOTHER SIDE OF ${m.toUpperCase()} · MIX ${n}`,
    mood_title_fmt: (m, c) => `${m} mood, ${c} songs for you.`,
    disc_eyebrow: '04 / FRESH FINDS', disc_title: 'Meet your<br><em>next favorite.</em>',
    disc_desc: 'Little discoveries, handpicked for our listening hours.',
    disc_note: 'A little set of original instrumental demos, made for our Side B listening room.',
    jour_eyebrow: '05 / THE JOURNAL', jour_title: 'Little notes<br><em>between songs.</em>',
    jour_blurb: "Because sometimes a song says what we can't.",
    jour_art: 'LISTEN<br>CLOSELY', jour_type: 'LISTENING NOTES · 5 MIN READ',
    jour_feat_title: 'On keeping a song for a version of yourself.',
    jour_feat_desc: "Some tracks become tiny time capsules. One intro, and suddenly we're somewhere we haven't been in years.",
    jour_quote: "Maybe the best playlist is just a collection of places we've been.",
    jour_quote_by: '— A note from our listening room',
    sub_eyebrow: '06 / YOUR TURN', sub_title: 'Got a song<br><em>for our room?</em>',
    sub_desc: 'Send us that one track you think more people should hear. It could end up in our next little collection.',
    sub_lbl_name: 'Your name', sub_ph_name: 'What should we call you?',
    sub_lbl_song: 'Song title', sub_ph_song: 'Name of the song',
    sub_lbl_artist: 'Artist', sub_ph_artist: "Who's the artist?",
    sub_lbl_reason: 'Why this song?', sub_ph_reason: 'Tell us a little story...',
    sub_btn: 'Send your pick',
    sub_sending: 'Sending...',
    sub_required: 'Name, song title, and artist are required.',
    sub_success: 'Thank you! Your song recommendation has been saved.',
    con_eyebrow: '07 / SAY HELLO', con_title: "Let's talk<br><em>music.</em>",
    con_desc: 'Have a collaboration idea, a playlist request, or just want to say hi? Our chat is open.',
    con_wa_intro: 'Pick a topic first. We have prepared the message—just continue via WhatsApp.',
    con_wa_label: 'I WANT TO TALK ABOUT...',
    opt_playlist: 'Playlist request', opt_collab: 'Collaboration', opt_recommend: 'Song recommendation',
    opt_feature: 'Music feature', opt_feedback: 'Feedback', opt_other: 'Something else',
    con_wa_btn: 'Continue to WhatsApp',
    con_wa_note: 'Your message will open in WhatsApp automatically. Just press Send.',
    footer_tag: 'Made for the love of listening.',
    player_idle: 'Nothing playing yet', player_sub: 'Choose a track to begin', player_tap: 'Tap play to start listening',
    wa_msgs: {
      playlist: "Hi Side B Society! I'd like to request a playlist. Could you help us find a playlist for my mood?",
      collab: "Hi Side B Society! We'd love to discuss a collaboration. Let's talk!",
      recommend: 'Hi Side B Society! I have a song recommendation to share with you.',
      feature: "Hi Side B Society! I'd like to suggest a music feature for your listening room.",
      feedback: 'Hi Side B Society! I have some feedback to share with you. Hope it helps!',
      other: 'Hi Side B Society! I have something I want to ask you about.'
    }
  },
  id: {
    nav_home: 'Beranda', nav_about: 'Cerita kami', nav_playlists: 'Playlist', nav_mood: 'Pencocok Mood',
    nav_discover: 'Temukan', nav_journal: 'Jurnal', nav_submit: 'Kirim lagu', nav_contact: 'Kontak',
    hero_eyebrow: 'SUDUT KECIL UNTUK PECINTA MUSIK',
    hero_title: 'Beberapa lagu terasa<br><em>seperti dirimu.</em>',
    hero_intro: 'Ruang tempat kami menemukan lagu repeat berikutnya, menyimpan lagu yang bermakna, dan berbagi cerita kecil dari dunia kami.',
    hero_btn: 'Jelajahi playlist', hero_link: 'Kenali kami',
    scribble_one: 'tekan play<br>dan santai dulu', scribble_two: 'dibuat demi cinta pada bunyi',
    side_note: 'GULIR UNTUK MENJELAJAH — 001',
    about_eyebrow: '01 / CERITA KAMI', about_title: 'Bukan sekadar musik.<br><em>Ini sebuah rasa.</em>',
    about_p1: 'Side B Society adalah sudut musik independen untuk pendengar yang penasaran. Kami mengumpulkan lagu untuk pagi yang pelan, perjalanan jauh, pikiran larut malam, dan momen di antaranya.',
    about_p2: 'Tidak perlu selera yang sempurna. Cukup bawa telingamu, ceritamu, dan lagu yang terus kamu putar.',
    about_link: 'Bagikan lagu ke kami', about_stamp: 'LAGU<br>BAGUS<br>TEMAN<br>SERU',
    pl_eyebrow: '02 / RUANG DENGAR', pl_title: 'Playlist untuk<br><em>setiap suasana hati.</em>',
    pl_blurb: 'Pilih perasaanmu. Kami siapkan soundtrack-nya.',
    pl1_type: 'LEMBUT & CERAH', pl1_desc: 'Untuk kopi, jendela terbuka, dan tanpa terburu-buru.',
    pl2_type: 'DALAM PERJALANAN', pl2_desc: 'Untuk jalan panjang dan nyanyi lirik yang kadang salah.',
    pl3_type: 'TENGAH MALAM', pl3_desc: 'Untuk pikiran yang baru muncul lewat tengah malam.',
    pl_play: 'Putar playlist',
    mood_eyebrow: '03 / PENCOCOK MOOD', mood_title: 'Bagaimana perasaanmu<br><em>hari ini?</em>',
    mood_desc: 'Pilih mood dan kami carikan 10 lagu untukmu. Kurang pas? Acak 10 lagu lainnya.',
    m_happy: '☀ Senang', m_happy_sub: 'Lagu ceria & bikin semangat',
    m_sad: '☁ Sedih', m_sad_sub: 'Untuk hari-hari yang lebih pelan',
    m_calm: '〰 Tenang', m_calm_sub: 'Pelandar & tarik napas',
    m_energetic: '✳ Berenergi', m_energetic_sub: 'Bangun dan ikut bergerak',
    m_romantic: '♡ Romantis', m_romantic_sub: 'Penuh rasa deg-degan manis',
    m_confident: '↗ Percaya Diri', m_confident_sub: 'Energi tokoh utama',
    mood_shuffle: 'Acak 10 lagi ↻',
    mood_note: 'Link lagu membuka hasil pencarian Spotify. Pilihan harian diperbarui otomatis; acak memberi kami set lain tanpa mengulang sampai koleksi mood habis.',
    mood_loading: 'Mencari soundtrack untukmu...',
    mood_listen: 'Dengar ↗',
    mood_daily_head: (m) => `PILIHAN ${m.toUpperCase()} HARI INI`,
    mood_shuffle_head: (m, n) => `SISI LAIN ${m.toUpperCase()} · MIX ${n}`,
    mood_title_fmt: (m, c) => `Mood ${m}, ${c} lagu untukmu.`,
    disc_eyebrow: '04 / TEMUAN BARU', disc_title: 'Temukan<br><em>favorit barumu.</em>',
    disc_desc: 'Temuan kecil pilihan untuk menemani jam dengar kami.',
    disc_note: 'Kumpulan demo instrumental orisinal untuk ruang dengar Side B kami.',
    jour_eyebrow: '05 / JURNAL', jour_title: 'Catatan kecil<br><em>di sela lagu.</em>',
    jour_blurb: 'Karena kadang sebuah lagu mengatakan hal yang tak terucap.',
    jour_art: 'DENGARKAN<br>LEBIH DEKAT', jour_type: 'CATATAN DENGAR · 5 MENIT BACA',
    jour_feat_title: 'Tentang menyimpan lagu untuk versi dirimu sendiri.',
    jour_feat_desc: 'Beberapa lagu jadi kapsul waktu kecil. Satu intro saja, dan tiba-tiba kami berada di tempat yang lama tak disinggahi.',
    jour_quote: 'Mungkin playlist terbaik hanyalah kumpulan tempat yang pernah kami singgahi.',
    jour_quote_by: '— Catatan dari ruang dengar kami',
    sub_eyebrow: '06 / GILIRANMU', sub_title: 'Punya lagu<br><em>untuk ruang kami?</em>',
    sub_desc: 'Kirim satu lagu yang menurutmu layak didengar lebih banyak orang. Bisa masuk koleksi kami berikutnya.',
    sub_lbl_name: 'Namamu', sub_ph_name: 'Kami panggil kamu siapa?',
    sub_lbl_song: 'Judul lagu', sub_ph_song: 'Nama lagunya',
    sub_lbl_artist: 'Artis', sub_ph_artist: 'Siapa penyanyinya?',
    sub_lbl_reason: 'Kenapa lagu ini?', sub_ph_reason: 'Ceritakan sedikit kisahnya...',
    sub_btn: 'Kirim pilihanmu',
    sub_sending: 'Mengirim...',
    sub_required: 'Nama, judul lagu, dan artis wajib diisi.',
    sub_success: 'Terima kasih! Rekomendasi lagumu sudah kami simpan.',
    con_eyebrow: '07 / SAPA KAMI', con_title: 'Ngobrol soal<br><em>musik yuk.</em>',
    con_desc: 'Punya ide kolaborasi, request playlist, atau cuma mau menyapa? Chat kami terbuka.',
    con_wa_intro: 'Pilih dulu keperluanmu. Kami sudah siapkan pesannya, tinggal lanjut lewat WhatsApp.',
    con_wa_label: 'AKU INGIN MEMBAHAS...',
    opt_playlist: 'Request playlist', opt_collab: 'Kolaborasi', opt_recommend: 'Rekomendasi lagu',
    opt_feature: 'Feature musik', opt_feedback: 'Masukan / feedback', opt_other: 'Hal lainnya',
    con_wa_btn: 'Lanjut ke WhatsApp',
    con_wa_note: 'Pesan otomatis akan terbuka di WhatsApp. Kamu tinggal tekan Kirim.',
    footer_tag: 'Dibuat demi cinta pada kegiatan mendengar.',
    player_idle: 'Belum ada lagu diputar', player_sub: 'Pilih lagu untuk mulai', player_tap: 'Tekan play untuk mulai mendengar',
    wa_msgs: {
      playlist: 'Halo Side B Society! Aku mau request playlist. Bisa bantu pilihkan playlist yang pas untuk mood-ku?',
      collab: 'Halo Side B Society! Kami tertarik berdiskusi soal kolaborasi. Yuk ngobrol!',
      recommend: 'Halo Side B Society! Aku punya rekomendasi lagu yang ingin kubagikan ke kalian.',
      feature: 'Halo Side B Society! Aku ingin mengusulkan feature musik untuk ruang dengar kalian.',
      feedback: 'Halo Side B Society! Aku punya masukan untuk kalian. Semoga membantu!',
      other: 'Halo Side B Society! Ada hal yang ingin aku tanyakan ke kalian.'
    }
  }
};

let anindya_lang = localStorage.getItem('anindya_lang') || 'en';
function anindya_t(key) {
  return ANINDYA_I18N[anindya_lang]?.[key] ?? ANINDYA_I18N.en[key] ?? key;
}

async function anindya_db_insert(table, payload) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function anindya_db_get_songs(mood) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/songs?mood=eq.${encodeURIComponent(mood)}&select=id,title,artist,spotify_url`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) && rows.length ? rows : null;
  } catch {
    return null;
  }
}

function anindya_build_local_songs(mood) {
  return (ANINDYA_SONGS_CATALOG[mood] || []).map(([title, artist], idx) => ({
    id: idx + 1,
    title,
    artist,
    spotify_url: `https://open.spotify.com/search/${encodeURIComponent(`${title} ${artist}`)}`
  }));
}

// Player
const anindya_tracks = [
  { title: 'Golden Hour Demo', artist: 'Side B Selection · Soft pop', src: 'audio/golden-hour.wav' },
  { title: 'Somewhere, Slowly', artist: 'Side B Selection · Indie', src: 'audio/somewhere-slowly.wav' },
  { title: 'Blue Room', artist: 'Side B Selection · Dream pop', src: 'audio/blue-room.wav' }
];
const anindya_audio = document.getElementById('anindya_audio');
const anindya_play = document.getElementById('anindya_play');
const anindya_seek = document.getElementById('anindya_seek');
let anindya_current_track = 0;

function anindya_time(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remaining}`;
}

function anindya_load_track(index, autoplay = true) {
  anindya_current_track = (index + anindya_tracks.length) % anindya_tracks.length;
  const track = anindya_tracks[anindya_current_track];
  anindya_audio.src = track.src;
  document.getElementById('anindya_now_title').textContent = track.title;
  document.getElementById('anindya_now_artist').textContent = track.artist;
  anindya_seek.value = 0;
  if (autoplay) {
    anindya_audio.play().then(() => { anindya_play.textContent = 'Ⅱ'; }).catch(() => {
      document.getElementById('anindya_now_artist').textContent = anindya_t('player_tap');
    });
  }
}

function anindya_toggle_play() {
  if (!anindya_audio.src) anindya_load_track(0, false);
  if (anindya_audio.paused) {
    anindya_audio.play().then(() => { anindya_play.textContent = 'Ⅱ'; }).catch(() => {});
  } else {
    anindya_audio.pause();
    anindya_play.textContent = '▶';
  }
}

anindya_play.addEventListener('click', anindya_toggle_play);
document.getElementById('anindya_prev').addEventListener('click', () => anindya_load_track(anindya_current_track - 1));
document.getElementById('anindya_next').addEventListener('click', () => anindya_load_track(anindya_current_track + 1));
document.getElementById('anindya_volume').addEventListener('input', event => { anindya_audio.volume = Number(event.target.value); });
anindya_audio.volume = 0.7;
anindya_audio.addEventListener('timeupdate', () => {
  if (anindya_audio.duration) {
    anindya_seek.value = (anindya_audio.currentTime / anindya_audio.duration) * 100;
    document.getElementById('anindya_current_time').textContent = anindya_time(anindya_audio.currentTime);
  }
});
anindya_audio.addEventListener('loadedmetadata', () => { document.getElementById('anindya_duration').textContent = anindya_time(anindya_audio.duration); });
anindya_audio.addEventListener('ended', () => anindya_load_track(anindya_current_track + 1));
anindya_seek.addEventListener('input', () => {
  if (anindya_audio.duration) anindya_audio.currentTime = (Number(anindya_seek.value) / 100) * anindya_audio.duration;
});
document.querySelectorAll('[data-track]').forEach(button => button.addEventListener('click', () => anindya_load_track(Number(button.dataset.track))));

// Mobile nav
const anindya_menu_toggle = document.getElementById('anindya_menu_toggle');
const anindya_nav = document.getElementById('anindya_nav');
anindya_menu_toggle.addEventListener('click', () => anindya_nav.classList.toggle('anindya_open'));
anindya_nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => anindya_nav.classList.remove('anindya_open')));

// Song submission
document.getElementById('anindya_song_form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.target;
  const message = document.getElementById('anindya_song_message');
  const button = form.querySelector('button[type=submit]');
  const name = form.name.value.trim();
  const song = form.song.value.trim();
  const artist = form.artist.value.trim();
  const reason = form.reason.value.trim();

  if (!name || !song || !artist) {
    message.textContent = anindya_t('sub_required');
    return;
  }

  button.disabled = true;
  message.textContent = anindya_t('sub_sending');
  try {
    const savedLocal = JSON.parse(localStorage.getItem('anindya_song_submissions') || '[]');
    savedLocal.push({ visitor_name: name, song_title: song, artist, reason, created_at: new Date().toISOString() });
    localStorage.setItem('anindya_song_submissions', JSON.stringify(savedLocal));
    await anindya_db_insert('song_submissions', { visitor_name: name, song_title: song, artist, reason });
    message.textContent = anindya_t('sub_success');
    form.reset();
  } finally {
    button.disabled = false;
  }
});

// WhatsApp link
const anindya_whatsapp_topic = document.getElementById('anindya_whatsapp_topic');
const anindya_whatsapp_link = document.getElementById('anindya_whatsapp_link');
function anindya_update_whatsapp_link() {
  const msgs = ANINDYA_I18N[anindya_lang]?.wa_msgs || ANINDYA_I18N.en.wa_msgs;
  const text = encodeURIComponent(msgs[anindya_whatsapp_topic.value] || msgs.other);
  anindya_whatsapp_link.href = `https://wa.me/62895422393070?text=${text}`;
}
anindya_whatsapp_topic.addEventListener('change', anindya_update_whatsapp_link);

anindya_whatsapp_link.addEventListener('click', () => {
  const topic = anindya_whatsapp_topic.value;
  const logs = JSON.parse(localStorage.getItem('anindya_contact_requests') || '[]');
  logs.push({ topic, created_at: new Date().toISOString() });
  localStorage.setItem('anindya_contact_requests', JSON.stringify(logs));
  anindya_db_insert('contact_requests', { topic });
});

// Mood Matcher
const anindya_mood_labels = {
  en: { happy: 'Happy', sad: 'Sad', calm: 'Calm', energetic: 'Energetic', romantic: 'Romantic', confident: 'Confident' },
  id: { happy: 'Senang', sad: 'Sedih', calm: 'Tenang', energetic: 'Berenergi', romantic: 'Romantis', confident: 'Percaya Diri' }
};
const anindya_seen_by_mood = {};
let anindya_active_mood = null;
let anindya_mood_batch = 0;
let anindya_last_mode = 'daily';
let anindya_last_tracks = [];

function anindya_seeded_daily_ten(list, mood) {
  const today = new Date().toISOString().slice(0, 10);
  const seedStr = `${today}:${mood}`;
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 10);
}

function anindya_random_ten(list, excludeIds) {
  const unseen = list.filter(item => !excludeIds.has(item.id));
  const pool = unseen.length >= 10 ? unseen : [...list];
  if (unseen.length < 10) excludeIds.clear();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 10);
}

function anindya_escape_html(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function anindya_paint_mood_tracks(mood, mode, tracks) {
  const label = anindya_mood_labels[anindya_lang]?.[mood] || mood;
  const tracksBox = document.getElementById('anindya_mood_tracks');
  document.getElementById('anindya_mood_title').textContent = ANINDYA_I18N[anindya_lang].mood_title_fmt(label, tracks.length);
  document.getElementById('anindya_mood_day').textContent = mode === 'daily'
    ? ANINDYA_I18N[anindya_lang].mood_daily_head(label)
    : ANINDYA_I18N[anindya_lang].mood_shuffle_head(label, anindya_mood_batch);
  tracksBox.innerHTML = tracks.map((track, index) => `
    <article class="anindya_mood_track">
      <span class="anindya_mood_track_no">${String(index + 1).padStart(2, '0')}</span>
      <span class="anindya_mood_track_info">
        <strong>${anindya_escape_html(track.title)}</strong>
        <small>${anindya_escape_html(track.artist)}</small>
      </span>
      <a class="anindya_mood_listen" href="${anindya_escape_html(track.spotify_url)}" target="_blank" rel="noopener">${anindya_escape_html(anindya_t('mood_listen'))}</a>
    </article>
  `).join('');
}

async function anindya_render_mood_batch(mood, mode = 'daily') {
  const results = document.getElementById('anindya_mood_results');
  const tracksBox = document.getElementById('anindya_mood_tracks');
  results.hidden = false;
  tracksBox.innerHTML = `<p class="anindya_mood_note">${anindya_escape_html(anindya_t('mood_loading'))}</p>`;

  const catalog = (await anindya_db_get_songs(mood)) || anindya_build_local_songs(mood);
  if (!anindya_seen_by_mood[mood]) anindya_seen_by_mood[mood] = new Set();

  let tracks;
  if (mode === 'daily') {
    anindya_mood_batch = 0;
    tracks = anindya_seeded_daily_ten(catalog, mood);
    anindya_seen_by_mood[mood] = new Set(tracks.map(t => t.id));
  } else {
    anindya_mood_batch += 1;
    tracks = anindya_random_ten(catalog, anindya_seen_by_mood[mood]);
    tracks.forEach(t => anindya_seen_by_mood[mood].add(t.id));
  }

  anindya_last_mode = mode;
  anindya_last_tracks = tracks;
  anindya_paint_mood_tracks(mood, mode, tracks);
  document.querySelectorAll('.anindya_mood_choice').forEach(button => button.classList.toggle('anindya_selected', button.dataset.mood === mood));

  const activity = JSON.parse(localStorage.getItem('anindya_mood_activity') || '[]');
  activity.push({ mood, action_type: mode, created_at: new Date().toISOString() });
  localStorage.setItem('anindya_mood_activity', JSON.stringify(activity));
  anindya_db_insert('mood_activity', { mood, action_type: mode });
}

document.querySelectorAll('.anindya_mood_choice').forEach(button => button.addEventListener('click', () => {
  anindya_active_mood = button.dataset.mood;
  anindya_render_mood_batch(anindya_active_mood, 'daily');
}));
document.getElementById('anindya_mood_shuffle').addEventListener('click', () => {
  if (anindya_active_mood) anindya_render_mood_batch(anindya_active_mood, 'shuffle');
});

// Language switcher
function anindya_apply_language(lang) {
  anindya_lang = lang === 'id' ? 'id' : 'en';
  localStorage.setItem('anindya_lang', anindya_lang);
  document.documentElement.lang = anindya_lang;
  document.querySelectorAll('.anindya_lang_btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === anindya_lang));

  const dict = ANINDYA_I18N[anindya_lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = dict[el.dataset.i18n];
    if (typeof val === 'string') el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const val = dict[el.dataset.i18nHtml];
    if (typeof val === 'string') el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const val = dict[el.dataset.i18nPh];
    if (typeof val === 'string') el.placeholder = val;
  });

  anindya_update_whatsapp_link();
  if (anindya_active_mood && anindya_last_tracks.length) {
    anindya_paint_mood_tracks(anindya_active_mood, anindya_last_mode, anindya_last_tracks);
  }
}

document.querySelectorAll('.anindya_lang_btn').forEach(btn => {
  btn.addEventListener('click', () => anindya_apply_language(btn.dataset.lang));
});

anindya_apply_language(anindya_lang);