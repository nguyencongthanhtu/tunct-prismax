import React, { useRef, useState } from "react";
import miss from "./images/miss1.webp"
import poly from "./images/poly1.webp"
import shad from "./images/shad1.webp"
import vilvik from "./images/vivek1.webp"
import xabz from "./images/xabz1.png"
import himanshu from "./images/himanshu1.webp"
import oleg from "./images/oleg1.webp"
import abhiseck from "./images/abhiseck1.webp"
import dobbymoon from "./images/dobbymoon1.webp"
import dobbykaito from "./images/dobbykaito1.webp"

export default function InfiniteRoad() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const images = [
    miss.src,
    shad.src,
    vilvik.src,
    xabz.src,
    himanshu.src,
    oleg.src,
    abhiseck.src,
    poly.src,
    dobbymoon.src,
    dobbykaito.src
  ];

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true));
    }
  };

  return (
    <>
    <div className="perspective relative overflow-hidden cursor-pointer" onClick={toggleMusic}>
    <audio ref={audioRef} loop>
        <source src="https://res.cloudinary.com/zvpletrj/video/upload/v1783347223/Pin_D%E1%BB%B1_Ph%C3%B2ng_fokgit.mp3" type="audio/mpeg" />
      </audio>
      {/* Hành lang */}
      <div className="slider cursor-pointer">
        {images.map((_, i) => (
          <div className="corridor cursor-pointer" key={i}>
            <div className="wall left-wall">
              <img className="wall-img" src={images[7]} />
              <img className="wall-img" src={images[2]} />
              <img className="wall-img" src={images[4]} />
              <img className="wall-img" src={images[5]} />
              <img className="wall-img" src={images[9]} />
            </div>

            <div className="wall-down">
              <img
                className="wall-iii"
                src="https://png.pngtree.com/png-clipart/20250109/original/pngtree-red-carpet-png-image_19854010.png"
              />
            </div>

            <div className="wall right-wall">
              <img className="wall-img" src={images[0]} />
              <img className="wall-img" src={images[8]} />
              <img className="wall-img" src={images[1]} />
              <img className="wall-img" src={images[6]} />
              <img className="wall-img" src={images[3]} />
            </div>

            <div className="wall"></div>
            <div className="end-frame cursor-pointer" >
              <img 
                className="rounded-full w-20 h-20"
                src="https://pbs.twimg.com/profile_images/1962781271978815488/07fQQARS_400x400.jpg"
                alt="End of corridor"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
