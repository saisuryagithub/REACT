import { useState } from "react";

export function Parent()
{
    let n1=100;
    let n2=200;
    let learnername="Surya";
  let[childmsg,setchildmsg]=useState("");

    function fun6(msg)
    {
       setchildmsg(msg);
    }
    return(<div>
       <h3> Inside Parent Component</h3>
        <h5>Msg from child</h5>
    <h5>{childmsg}</h5>
        <Child  prop1={n1} prop2={n2} prop3={learnername}  fromchild={fun6}   />
    
   
    </div>);
}
export function Child({prop1,prop2,prop3,fromchild})
{
    let learnerdept="Full Stack"
    function fun5()
    {
        fromchild("Data from child to parent--"+learnerdept);
    }
    return(<div>
    <h3> Inside Child Component</h3>
    <h4>
        Properties/Data from Parent
        {prop1} ----- {prop2} ---{prop3}
        <button onClick={fun5}>ChildtoParent</button>
    </h4>
    </div>);
}