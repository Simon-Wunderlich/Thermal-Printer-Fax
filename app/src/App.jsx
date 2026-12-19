import "./index.css";
import "./App.css";
import { useState } from "react";


function App()
{
  const [to, setTo] = useState("");
  const [messagee, setMessage] = useState("");
  const [img, setImg] = useState(null);
  const user = "test";
  function changeMessage(e)
  {
    setMessage(e.target.value);
  }
  function changeTo(e)
  {
    setTo(e.target.value);
    console.log(e.target.value)
  }

  const handleFileChange = (event) => {
      const files = event.target.files;
      if (files && files.length > 0) {
        const uploadedFile = files[0];
        const reader = new FileReader();

        reader.onload = async (event) => {
          const fileData = event.target.result.toString();
          setImg(fileData);
        };
        reader.readAsDataURL(uploadedFile);
      }
    };

  function BigImagebutton()
  {
    return <><button onClick={sendMessage}><img className="Email-Img-Button" src="../src/assets/send.png"></img>hello</button></>
  }

  async function sendMessage()
  {
    console.log("sending");
    if (messagee == "")
    {
      return
    }
    const response = await fetch(
      'https://fax.sorry.horse/server/set', {
        headers:
        {
          'Content-Type': 'application/json'
        },
        method: "POST",
        body:
            JSON.stringify({user_id:to,sender:user,message:messagee,img_data:img})
    },
    );
    // let cool = await response.json();
    // console.log(cool);0
    console.log("sending");
    setTo("");
    setMessage("");
  }
  return <><div id="Desktop">
    {/* Header
      Subject
      Recipients
      Send Button

    Body
      Upload Media
    Type Text*/}
    <div id="Email">
      <div id="Email-Tasker"><button className="Close-Button">X</button></div>
      <div id="Email-Container">
        {/* <div>useless buttons <button className="Useless-Button">File</button></div>*/}
        <div id="Email-Buttons"><BigImagebutton></BigImagebutton></div>
        <div id="Email-Info"><label htmlFor="To">To:</label><input name="To" value={to} onInput={changeTo}></input><label htmlFor="Subject">Subject:</label><input name="Subject"></input></div>
        <div>formatting</div>
        <div><input type="file" onChange={handleFileChange}></input></div>
        <div><textarea id="Email-Text" value={messagee} onInput={changeMessage}></textarea></div>
      </div>
    </div>
  </div></>
}
export default App;
