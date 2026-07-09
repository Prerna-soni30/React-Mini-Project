export default  function Price({oldprice, newprice, indx}){
  let style ={
    textDecorationLine : "line-through"
  }
  let newstyle = {
    fontWeight : "bold"
  }
  let styles ={
    backgroundColor : "#e0c367",
    height: "30px",
    borderBottomLeftRadius : "14px",
     borderBottomLeftRight : "14px"
  }
    return(
    <div style={styles}>
   <span  style={style}>{oldprice}</span>
     &nbsp; &nbsp; &nbsp;
    <span style = {newstyle}>{newprice}</span>

    </div>
  
      
    );
}