function square(x)   //js function
{
    return x*x;
}
export function MySampleComp1()  //jsx component(view/UI)--html+js
{
    let num1=20;
    let squareofnum=square(num1);
    let marks=[76,86,90,93,65];
    return(<div>
        <h3>Sample Component</h3>
         <h4>Num value is num1 {num1}</h4>
          <h4>Square value of num1 is {squareofnum}   </h4>
          <ul>
         { 
         marks.map((x,i)=>
          (
            <li key={i}>{x}</li>
          ))
        }
            </ul>
        <MySampleComp2 />
    </div>);
}
export function MySampleComp2()
{
    let studentobj={sid:1001,sname:"Sadaf",sdept:"IT"};
    function formatoutput(x)
    {
   return "Student ID:"+x.sid+"---Name---"+x.sname+"--DEPT--"+x.sdept;
    }
    return(<div>
      <h4>Display Student details</h4>
      <h5>{formatoutput(studentobj)}</h5>
        <h5>{formatoutput(studentobj)}</h5>
    </div>);
}