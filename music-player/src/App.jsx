import { useState, useRef } from "react";
import "./App.css";

function App() {
  const songs = [
  {
    name: "Oops... I did it again",
    file: "/songs/song1.mp3",
    image: "/images/song1.png"
  },
  {
    name: "One more time",
    file: "/songs/song2.mp3",
    image: "/images/song2.png"
  },
  {
    name: "Toxic",
    file: "/songs/song3.mp3",
    image: "/images/song3.png"
  },
  {
    name: "Material Girl",
    file: "/songs/song4.mp3",
    image: "/images/song4.png"
  },
  {
    name: "Running up that Hill",
    file: "/songs/song5.mp3",
    image: "/images/song5.png"
  }
];

  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const audioRef = useRef(new Audio(songs[0].file));

  const playPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    const newIndex = (current + 1) % songs.length;
    setCurrent(newIndex);
    audioRef.current.src = songs[newIndex].file;
    audioRef.current.play();
    setIsPlaying(true);
  };

  const prevSong = () => {
    const newIndex = (current - 1 + songs.length) % songs.length;
    setCurrent(newIndex);
    audioRef.current.src = songs[newIndex].file;
    audioRef.current.play();
    setIsPlaying(true);
  };

  const selectSong = (index) => {
    setCurrent(index);
    audioRef.current.src = songs[index].file;
    audioRef.current.play();
    setIsPlaying(true);
    setShowMenu(false);
  };

  return (
    <div className="container">
      <div className="player">

        {/* SCREEN */}
        <div className="screen">
          {showMenu ? (
            <div className="menu">
              {songs.map((song, index) => (
                <p key={index} onClick={() => selectSong(index)}>
                  {song.name}
                </p>
              ))}
            </div>
          ) : (
            <div className="song-info">
  <img 
    src={songs[current].image} 
    alt="cover" 
    className="cover"
  />

  <h2>{songs[current].name}</h2>
</div>
          )}
        </div>

        {/* WHEEL */}
        <div className="wheel">

          <div className="menu-btn" onClick={() => setShowMenu(!showMenu)}>
            MENU
          </div>

          <div className="prev" onClick={prevSong}>
            <img src="/icons/prev.svg" />
          </div>

          <div className="next" onClick={nextSong}>
            <img src="/icons/next.svg" />
          </div>

          <div className="play" onClick={playPause}>
            <img src={isPlaying ? "/icons/pause.svg" : "/icons/play.svg"} />
          </div>

          <div className="inner-circle"></div>

        </div>

      </div>
    </div>
  );
}

export default App;
