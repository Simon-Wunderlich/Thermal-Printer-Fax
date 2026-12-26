import "./index.css";
import "./scanlines.css"
import "./App.css";
import { useState} from "react";
import { useEffect } from "react";


function App()
{
  const [recievers,setReievers] = useState(["All","Akira","Simon","Chris","Lachie","Fab"])
  const [to, setTo] = useState([]);
  const [messagee, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [img, setImg] = useState(null);
  const [user,setUser] = useState("");
  const [emailOpen, setEmailOpen] = useState(true);
  const [signInOpen, setSignInOpen] = useState(false);
  const [isImgNull, setIsImgNull] = useState(true);
  const [formUsername, setFormUsername] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [token, setToken] = useState("");

  function signin_request()
  {
    return;
  }

  function changeMessage(e)
  {
    setMessage(e.target.value);
    console.log(isImgNull());
    console.log(img);
  }
  function changeSubject(e)
  {
    setSubject(e.target.value);
  }
  function changeFormUsername(e)
  {
    setFormUsername(e.target.value);
  }
  function changeFormPassword(e)
  {
    setFormPassword(e.target.value);
  }

  function delete_img()
  {
    setImg(null);
  }
  useEffect(() =>
  {
    setIsImgNull(img == null);
  },[img])

  const handleFileChange = (event) => {
    console.log("hi");
      const files = event.target.files;
      if (files && files.length > 0) {
        const uploadedFile = files[0];
        const reader = new FileReader();

        reader.onload = async (event) => {
          console.log("hello");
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
    if (to==[]||(messagee==""&&img==null))
    {
      alert("Cannot send an Empty Message");
      console.log("Code 01: Invalid Message");
      return;
    }
    if (user == "")
    {
      alert("Please Sign in Before Sending a Fax");
      console.log("Code 02: Invalid Signin");
      return;

    }
    console.log("sending");
    const response = await fetch(
      'https://fax.sorry.horse/server/set', {
        headers:
        {
          'Content-Type': 'application/json'
        },
        method: "POST",
        body:
            JSON.stringify({user_id:to,sender:user,message:messagee,img_data:img,subj:subject})
    },
    );
    // let cool = await response.json();
    // console.log(cool);0
    console.log("sending");
    setTo([]);
    setMessage("");
  }

  function close_email()
  {
    setEmailOpen(!emailOpen);
  }
  function close_signin()
  {
    setSignInOpen(!signInOpen);
  }

  function EmailInfoStuff(){
    return <div className="Email-Info-Singular">
    <img className="Email-Info" src={"../src/assets/Subject.png"}></img>
    <label className="Email-Info" htmlFor={"Subject"}>{"Subject"}:</label>
    <input className="Email-Info textbox" name={"Subject"} value={subject} onInput={changeSubject} ></input>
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

        <div id="popover">
        {recievers.map((item,index) => (<><input key={index} className="Reciever"type="button" onClick={add_reciever} value={item}></input></>))}
        </div>



    </>
  }

  function remove_reciever(e)
  {
    let newarr = [];
    for (let i = 0; i < to.length; i++)
    {
      if (to[i] != e.target.value)
      {
        newarr.push(to[i])
      }
    }
    setTo(newarr);
  }

  function EmailRecievers()
  {
    return <button className="Email-Info-Singular">
    <img className="Email-Info" src={"../src/assets/To.png"}></img>
      <label className="Email-Info" htmlFor={"To"}>{"To"}:</label>
      <div className="replacementboxtext">{to.map((item) => <><p className="replacementboxtext">{item}</p><button onClick={remove_reciever} className="replacementboxtext" value={item}>x</button></>) }</div>
      <input className="Email-Info textbox" disabled name={"To"} />
      <AllRecievers></AllRecievers>
  </button>
  }

  return <><div id="Desktop">
    <div className="scanline">
      <img className="cristal" id="image" src="../src/assets/texture.png"/>
			</div>
    {emailOpen ? (
      <div id="Email">
      <div className="Tab-Header"><h1>Fax Client</h1><button onClick={close_email} className="Close-Button">X</button></div>
      <div id="Email-Container">
          <div className="Useless-Button"><button className="Useless-Button" id="File-Button">File<label htmlFor="file" id="File-Dropdown">Insert</label></button><button className="Useless-Button">View</button><button className="Useless-Button">hehe</button></div>
          <div id="Email-Gap"></div>
        <div id="Email-Buttons">{BigImagebutton("../src/assets/send.png")}</div>
          <div id="Email-Info">
            {EmailRecievers()}
            {/* {AllRecievers()}*/}
            {EmailInfoStuff("Subject")}

            <div className="bottom-field">
              <input type="file" id="file" onChange={handleFileChange} hidden></input> <label htmlFor="file"><img className="imageupload" src="../src/assets/attach.png"></img></label>
              {isImgNull ? (<></>):(<><img className="bottom-field" src={img}></img><button onClick={delete_img} className="bottom-field">x</button></>)}
            </div>
          </div>

        <div><textarea className="textbox" id="Email-Text" value={messagee} onInput={changeMessage}></textarea></div>
      </div>

    </div>
    ) : (<>{signInOpen ? (<></>): (<button onClick={close_email} className="Email-Desktop"><img className="Email-Desktop" src="../src/assets/fax.png"></img></button>)}</>)}

    {signInOpen ? (<div className="Sign-In">
      <div className="Tab-Header"><h1>Signer Inner</h1><button onClick={close_signin} className="Close-Button">X</button></div>
      <div id="Sign-In-Container">
        <label>Username</label><input value={formUsername} onInput={changeFormUsername}></input>
        <label>Password</label><input value={formPassword} onInput={changeFormPassword}></input>
        <input type="submit" value={"Sign In"} onClick={signin_request}></input>
      </div>

    </div>) : (<>{emailOpen ? (<></>):(<button className="Signin-Desktop" onClick={close_signin} ><img className="Signin-Desktop" src="../src/assets/signin.png"></img></button>) }</>)}

  </div></>

}
export default App;
