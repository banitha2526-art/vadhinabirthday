
import './App.css'
import { useRef, useState } from 'react'

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [password, setPassword] = useState('')
  const [showSurprise, setShowSurprise] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const musicRef = useRef(null)
  const voiceRef = useRef(null)

  const photos = [
    { src: '/photos/photo2.jpeg', caption: 'A Beautiful Memory ♡' },
    { src: '/photos/photo3.jpeg', caption: 'Sweet Moments ♡' },
    { src: '/photos/photo4.jpeg', caption: 'Precious Memories ♡' },
    { src: '/photos/photo5.jpeg', caption: 'Together Forever ♡' },
    { src: '/photos/photo6.jpeg', caption: 'Lovely Moments ♡' },
    { src: '/photos/photo7.jpeg', caption: 'Always Special ♡' }
  ]

  const unlockWebsite = () => {
    if (password === '0440') {
      setIsUnlocked(true)
    } else {
      alert('Wrong password! Try again ❤️')
    }
  }

  const toggleMusic = async () => {
    if (!musicRef.current) return

    if (isPlaying) {
      musicRef.current.pause()
      setIsPlaying(false)
    } else {
      voiceRef.current?.pause()

      try {
        await musicRef.current.play()
        setIsPlaying(true)
      } catch {
        alert('Music could not play. Please check the music file.')
      }
    }
  }

  const playVoice = () => {
    musicRef.current?.pause()
    setIsPlaying(false)
  }

  if (!isUnlocked) {
    return (
      <div className="lock-screen">
        <div className="lock-card">
          <div className="lock-heart">♡</div>
          <h1>A Special Surprise</h1>
          <p>Only for someone very special!</p>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') unlockWebsite()
            }}
          />

          <button onClick={unlockWebsite}>
            Unlock Your Surprise ♡
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="website">

      <div className="floating-hearts" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} style={{ '--i': i }}>♡</span>
        ))}
      </div>

      <nav className="navbar">
        <h2>♡ Our Memories</h2>
        <span>Made with Love</span>
      </nav>

      <section className="hero">
        <div className="hero-decoration">✧ ♡ ✧</div>

        <p className="small-title">
          A LITTLE SURPRISE FOR SOMEONE SPECIAL
        </p>

        <h1>
          Happy Birthday
          <br />
          <span>My Dear Vadhina ♡</span>
        </h1>

        <p className="hero-text">
          You are not just family, you are a beautiful
          part of my life. Today is all about you!
        </p>

        <a href="#memories" className="hero-button">
          Open Your Surprise ♡
        </a>
      </section>

      <section className="music-section">
        <div className="music-card">
          <div className="music-icon">🎵</div>

          <div className="music-info">
            <h3>A Birthday Melody</h3>
            <p>A little song filled with love ♡</p>
          </div>

          <button className="music-play" onClick={toggleMusic}>
            {isPlaying ? 'Ⅱ Pause Music' : '▶ Play Music'}
          </button>

          <audio
            ref={musicRef}
            src="/music/birthday-song.mp3"
            loop
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          />
        </div>
      </section>

      <section className="memories" id="memories">
        <p className="small-title">OUR BEAUTIFUL JOURNEY</p>

        <h2>Beautiful Memories ♡</h2>

        <p className="section-description">
          Every picture tells a story, every moment is special.
        </p>

        <div className="photo-gallery">
          {photos.map((photo, index) => (
            <div
              className={`photo-card photo-${index + 1}`}
              key={photo.src}
            >
              <div className="photo-frame">
                <img src={photo.src} alt={photo.caption} />
              </div>
              <p>{photo.caption}</p>
              <span className="photo-heart">♡</span>
            </div>
          ))}
        </div>

        <div className="voice-card">
          <div className="voice-icon">🎙️</div>

          <p className="small-title">A MESSAGE FROM MY HEART</p>

          <h3>A Little Message From Me ♡</h3>

          <p>
            I wanted to wish you in my own voice.
            Listen to this little message made especially for you!
          </p>

          <audio
            ref={voiceRef}
            src="/music/my_voice.mp4"
            controls
            onPlay={playVoice}
          />
        </div>
      </section>

      <section className="letter-section">
        <div className="letter">
          <div className="letter-flower">🌷</div>

          <p className="small-title">FROM MY HEART</p>

          <h2>My Dear Vadhina ♡</h2>

          <p>
            I feel so lucky to have you in our family.
            You are such a special person, and your presence
            makes our family more beautiful.
          </p>

          <p>
            May your life always be filled with happiness,
            love, success and endless beautiful memories.
          </p>

          <p>
            Keep smiling and stay happy always.
            You deserve all the wonderful things in life!
          </p>

          <h3>With lots of love ♡</h3>
        </div>
      </section>

      <section className="surprise-section">
        <div className="surprise-decoration">✧ 🎀 ✧</div>

        <h2>One More Little Surprise ♡</h2>

        <p>There is something special waiting for you!</p>

        <button
          className="surprise-button"
          onClick={() => setShowSurprise(!showSurprise)}
        >
          {showSurprise ? 'Close Surprise ♡' : 'Open Your Gift 🎁'}
        </button>

        {showSurprise && (
          <div className="gift-message">
            <div className="gift-icon">🎁</div>

            <h2>Happy Birthday Vadhina! ❤️</h2>

            <p>
              You are precious, you are loved,
              and you will always be special to me!
            </p>

            <div className="gift-hearts">♡ ♡ ♡</div>
          </div>
        )}
      </section>

      <footer>
        <p>Made with endless love for my dear vadhina ♡</p>
        <span>Forever Special • Forever Loved</span>
      </footer>

    </div>
  )
}

export default App
