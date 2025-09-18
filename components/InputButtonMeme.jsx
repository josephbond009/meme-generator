import { useState, useEffect, useRef } from "react";
import axios from "axios";
import html2canvas from "html2canvas"

export default function InputButtonMeme() {
  const [memes, setMemes] = useState({
    topText: "Go home",
    bottomText: "Take all my money",
    memeImg: "http://i.imgflip.com/1bij.jpg"
  });

  const [completeMemes, setCompleteMemes] = useState([])

  const memeRef = useRef(null)

  useEffect(() => {
    async function fetchMeme() {
      try {
        const response = await axios.get("https://api.imgflip.com/get_memes");
        console.log(response);
        const data = response.data.data.memes;
        setCompleteMemes(data);
        console.log(memes);
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    }

    fetchMeme();
  }, []);

  function generateMeme() {
    const randIndex = Math.floor(Math.random() * completeMemes.length)
    const memeUrl = completeMemes[randIndex].url

    setMemes((prevState) => {
        return(
            {
                ...prevState,
                memeImg: memeUrl
            }
        )
    })
  }

  function handleChange(e) {
    const {name, value} = e.currentTarget
    setMemes((prevSate)=> {
        return(
            {
                ...prevSate,
                [name]: value
            }
        )
    })

  }

  async function downloadMeme() {
    if (memeRef.current) {
      try {
        const canvas = await html2canvas(memeRef.current, {
          useCORS: true,
          allowTaint: true,
          backgroundColor: null
        });
        const dataURL = canvas.toDataURL("image/png");

        const link = document.createElement("a");
        link.href = dataURL;
        link.download = "meme.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (error) {
        console.error("Error generating meme:", error);
        alert("Failed to download meme. Please try again.");
      }
    }
  }

  return (
    <main className="meme-generator">
      <section className="form-sec">
          <div className="text-sec">
            <label htmlFor="top">Top Text</label>
            <input onChange={handleChange} type="text" name="topText" id="top" placeholder={memes.topText} value={memes.topText} />
          </div>

          <div className="text-sec">
            <label htmlFor="bottom">Bottom Text</label>
            <input onChange={handleChange} type="text" name="bottomText" id="bottom" placeholder={memes.bottomText} value={memes.bottomText} />
          </div>
      </section>

      <section className="btn">
        <button onClick={generateMeme}>Get a new meme image 🖼</button>
      </section>

      <section className="meme" ref={memeRef}>
        <img src={memes.memeImg} />
        <span className="top">{memes.topText}</span>
        <span className="bottom">{memes.bottomText}</span>
      </section>

      <section className="btn download-btn">
        <button onClick={downloadMeme}>Download Meme ⬇️</button>
      </section>
    </main>
  );
}
