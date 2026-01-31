let btn1= document.querySelector("#btn1");

btn1.onclick=(evt)=>{
    console.log(evt.target)
     console.log(evt.type)
      console.log(evt.clientX)
    console.log("button was clicked") 
}
