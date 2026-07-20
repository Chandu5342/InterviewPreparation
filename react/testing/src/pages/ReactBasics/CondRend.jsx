function CondRend({isflag})
{
    return(
        <>
           {isflag?<h1>login ayyav</h1>:<h1>avvvledhu</h1>}
           {isflag && <h1>Loigni</h1>}
        </>
    )
}   

export default CondRend