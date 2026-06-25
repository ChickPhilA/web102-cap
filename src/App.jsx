import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'
import APIForm from './Components/APIForm'
import Gallery from './Components/Gallery';


const ACCESS_KEY = import.meta.env.VITE_APP_ACCESS_KEY;



function App() {

  const [screenshot, setScreenshot] = useState(null)
  const [prevImages, setPrevImages] = useState([])

  {/* our inputs the user will put in to describe their screenshots */}
  const [inputs, setInputs] = useState({
    url: "",
    format: "",
    no_ads: "",
    no_cookie_banners: "",
    width: "",
    height: ""
  })

  const reset = () => {
    setInputs({
      url: "",
      format: "",
      no_ads: "",
      no_cookie_banners: "",
      width: "",
      height: ""
    })
  }

  const makeQuery = (updatedInputs) => {
    let wait_until = "network_idle"
    let response_type = "json"
    let fail_on_status = "400%2C404%2C500-511";
    let url_starter = "https://";
    let fullURL = url_starter + updatedInputs.url;

    let query = `https://api.apiflash.com/v1/urltoimage?access_key=${ACCESS_KEY}&url=${fullURL}&format=${updatedInputs.format}&width=${updatedInputs.width}&height=${updatedInputs.height}&no_cookie_banners=${updatedInputs.no_cookie_banners}&no_ads=${updatedInputs.no_ads}&wait_until=${wait_until}&response_type=${response_type}&fail_on_status=${fail_on_status}`;

    callAPI(query).catch(console.error)
  }


  const submitForm = () => {

    let defaultValues = {
      format: "jpeg",
      no_ads: "true",
      no_cookie_banners: "true",
      width: "1920",
      height: "1080"
    }

    if (inputs.url == "" || inputs.url == " ") {
      alert("Please provide a URL before submitting!")
      return
    }
    else {
      const updatedInputs = {...inputs }
      for (const [key, value] of Object.entries(inputs)) {
        if(value == "") {
          // if the value given is empty, just plug that value in with default values
          updatedInputs[key] = defaultValues[key]
        }
      }
      setInputs(updatedInputs)
      makeQuery(updatedInputs)
    }

  }

  const callAPI = async (query) => {
    // what we'll get back from the service or backend
    const response = await fetch(query) // fetching the data/response from our query
    const json = await response.json() // once our data has been finally returned, convert it into JSON format

    // remember that this whole function is puased until a Promise is resolved

    if(json.url == null) {
      alert("No screenshot was taken from the URL!")
    }
    else {
      setScreenshot(json.url)
      setPrevImages((images) => [...images, json.url])
      reset()
    }
  }

  return (
    <div className="whole-page">
      <h1> Build Your Own Screenshot! 📸</h1>

      <APIForm
        inputs={inputs}
        handleChange={(e) =>
          setInputs((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value.trim()
          }))
        }
        onSubmit={submitForm}
      />
      {screenshot ? (
        <img
          className="screenshot"
          src={screenshot}
          alt="Screenshot returned"
        />
      ) : (
        <div></div>
      )}

      <div className="container">
        <h3> Current Query Status: </h3>
        <div className="container">
          <Gallery images={prevImages} />
        </div>
        <p>
          https://api.apiflash.com/v1/urltoimage?access_key=ACCESS_KEY    
          <br></br>
          &url={inputs.url} <br></br>
          &format={inputs.format} <br></br>
          &width={inputs.width}
          <br></br>
          &height={inputs.height}
          <br></br>
          &no_cookie_banners={inputs.no_cookie_banners}
          <br></br>
          &no_ads={inputs.no_ads}
          <br></br>
        </p>
      </div>

      <br></br>

    </div>
  )
}

export default App
