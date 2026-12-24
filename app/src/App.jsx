import "./index.css";
import "./scanlines.css"
import "./App.css";
import { useState} from "react";
import { useFocusWithin } from '@mantine/hooks';


function App()
{
  const [recievers,setRecievers] = useState(["All","Akira","Simon","Chris"])
  const [to, setTo] = useState([]);
  const [messagee, setMessage] = useState("");
  const [img, setImg] = useState(null);
  const user = "test";
  const [emailOpen, setEmailOpen] = useState(true);
  const { ref, focused } = useFocusWithin();

  function changeMessage(e)
  {
    setMessage(e.target.value);
    console.log(focused);

  }
  function changeTo(e)
  {
    setTo(e.target.value);
    console.log(e.target.value);
    console.log(focused);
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

  function BigImagebutton(file_path)
  {
    return <><button className="Email-Img-Button" onClick={sendMessage}><img className="Email-Img-Button" src={file_path}></img><p className="Email-Img-Button">send</p></button></>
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

  function close_email()
  {
    setEmailOpen(!emailOpen);
  }

  function EmailInfoStuff(beep,too,oninptu){
    return <div className="Email-Info-Singular">
    <img className="Email-Info" src={"../src/assets/"+beep+".png"}></img>
    <label className="Email-Info" htmlFor={beep}>{beep}:</label>
    <input className="Email-Info textbox" name={beep} value={too} onInput={oninptu} ></input>
  </div>
  }

  function check_all(target)
  {
    return (target != "All");
  }


  function add_reciever(e)
  {

    if (to.includes("All"))
    {
      console.log(to);
      setTo(to.filter(check_all));
      console.log(to);
    }
    if (!to.includes(e.target.value))
    {
      setTo(to => [...to, e.target.value]);
      console.log("adding to to");
    }
    if (e.target.value =="All")
    {
      setTo(["All"]);
    }

  }

  function AllRecievers()
  {
    return <>
      {focused ? (<div id="popover">
        {recievers.map((item,index) => (<><input key={index} className="Reciever"type="button" onClick={add_reciever} value={item}></input></>))}
      </div>) : (<></>)}


    </>
  }

  function EmailRecievers()
  {
    return <div className="Email-Info-Singular"  ref={ref}>
    <img className="Email-Info" src={"../src/assets/To.png"}></img>
    <label className="Email-Info" htmlFor={"To"}>{"To"}:</label>
      <input className="Email-Info textbox" name={"To"} value={to} onInput={changeTo} />
      <AllRecievers></AllRecievers>
  </div>
  }

  return <><div id="Desktop">
    <div className="scanline">
      <img className="cristal" id="image" src="../src/assets/texture.png"/>
			</div>
    {emailOpen ? (
      <div id="Email">
      <div id="Email-Tasker"><button onClick={close_email} className="Close-Button">X</button></div>
      <div id="Email-Container">
          <div className="Useless-Button"><button className="Useless-Button">File</button><button className="Useless-Button">View</button><button className="Useless-Button">hehe</button></div>
          <div id="Email-Gap"></div>
        <div id="Email-Buttons">{BigImagebutton("../src/assets/send.png")}</div>
          <div id="Email-Info">
            {EmailRecievers()}
            {/* {AllRecievers()}*/}
            {EmailInfoStuff("Subject")}

            <div><input type="file" id="file"onChange={handleFileChange} hidden></input> <label htmlFor="file"><img className="imageupload" src="../src/assets/attach.png"></img></label></div>
          </div>

        <div><textarea className="textbox" id="Email-Text" value={messagee} onInput={changeMessage}></textarea></div>
      </div>

    </div>
    ):(<>hi</>)}
  </div></>
}
export default App;
