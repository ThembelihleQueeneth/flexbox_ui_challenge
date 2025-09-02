import React from "react";




const Message : React.FC = () =>{
    const containerStyle: React.CSSProperties = {
        display: "grid",
        border: '1px solid black',
        backgroundColor: "#fff",
        width: '100%',
        height: '200vh',
        margin: '10px',
        gap:"1px",
        gridTemplateColumns: "repeat(4,1fr)",
        gridTemplateRows: "auto"
    }
    const item0 : React.CSSProperties ={
        backgroundColor: "#E6A817",
        border: '1px solid black',
        width: '80%',
        height: '70vh',
         margin:'2px'

}



const item1 : React.CSSProperties ={
     backgroundColor: "red",
        border: '1px solid black',
        width: '60%',
        height: '30vh',
        borderRadius: "50%",
        margin:'2px'


}
const item2 : React.CSSProperties ={
    backgroundColor: "red",
        border: '1px solid black',
        width: '70%',
        height: '30vh',
        margin:'2px'
       
}
const item3 : React.CSSProperties ={
    backgroundColor: "blue",
        border: '1px solid black',
        width: '96%',
        height: '30vh',
         margin:'2px'

}
const item4 : React.CSSProperties ={
    backgroundColor: "cyan",
        border: '1px solid black',
        width: '175%',
        height: '30vh',
        marginLeft:"95%",
        marginTop:"-100%"

}
const item5 : React.CSSProperties ={
      backgroundColor: "red",
        border: '1px solid black',
        width: '60%',
        height: '30vh',
        borderRadius: "50%",
        marginLeft:'175%',
        marginTop:"-100%"
}
const item6 : React.CSSProperties ={
    backgroundColor: "cyan",
        border: '1px solid black',
        width: '60%',
        height: '30vh',
        borderRadius: "50%",
        marginLeft:'138%',
        marginTop:"-100%"




}
const item7 : React.CSSProperties ={
    backgroundColor: "#5B3256",
        border: '1px solid black',
        width: '200%',
        height: '30vh',
       marginLeft:"-1426px",
       marginTop: "-40%"
    

}
const item8 : React.CSSProperties ={
    backgroundColor: "cyan",
        border: '1px solid black',
        width: '60%',
        height: '30vh',
        borderRadius: "50%",
        marginLeft:'202%',
        marginTop: "-100%"

}
const item9 : React.CSSProperties ={
        backgroundColor: "#E6A817",
        border: '1px solid black',
        width: '120%',
        height: '30vh',
        marginLeft:'170%',
        marginTop: "-100%"
        

}
const item10 : React.CSSProperties ={
    backgroundColor: "blue",
        border: '1px solid black',
        width: '60%',
        height: '30vh',
        borderRadius: "50%",
        marginLeft : "-200%",
        marginTop: "-33%"
         


}
const item11 : React.CSSProperties ={
     backgroundColor: "red",
        border: '1px solid black',
         width: '210%',
        height: '30vh',
        marginLeft : '-235%',
        marginTop: "-30%"
         

}
const item12 : React.CSSProperties ={
     backgroundColor: "blue",
        border: '1px solid black',
        width: '60%',
        height: '30vh',
        borderRadius: "50%",
        marginLeft: "310%",
        marginTop: "-100%"

}

return (
    <div style={containerStyle}>
        <div style={item0}></div>
        <div style={item1}></div>
        <div style={item2}></div>
         <div style={item3}></div>
        <div style={item4}></div>
        <div style={item5}></div>
        <div style={item6}></div>
        <div style={item7}></div>
        <div style={item8}></div>
        <div style={item9}></div>
        <div style={item10}></div>
        <div style={item11}></div>
        <div style={item12}></div>
        
    </div>
);

};






export default Message;