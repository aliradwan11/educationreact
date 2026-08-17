import './VideoPlayer.css';
import vidio from '../../assets/vidioplayer.mp4'
import { useRef } from 'react';

function VideoPlayer({playeState,setPlayState}) {

  const player = useRef(null);

  const closePlayer =(e)=>{
    if(e.target === player.current){
      setPlayState(false)
    }
  }

  return (
    <div className={`video-Player ${playeState?'':'hide'}`} ref={player} onClick={closePlayer}>
        <video src={vidio} autoPlay muted controls></video>
    </div>
  )
}

export default VideoPlayer