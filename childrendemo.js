export function Demo1()
{
    return(<div>
    <Demo2 />
    </div>);
}
export function Demo2()
{
    return(<div>
       <Card>Hello Am Paragraph1</Card>
        <Card>Hello Am Paragraph2</Card>
         <Card>Hello Am Paragraph3</Card>
    </div>);
}
export function Card({children})
{
    return(<div>
       <p style={{backgroundColor:'pink'}}> {children}</p>
    </div>);
}