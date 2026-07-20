import CustomHok from "./CustomHok"

function UseCust()
{
    const {data:users,loading}=CustomHok("https://jsonplaceholder.typicode.com/users")

    if(loading) return <p>loading....</p>
    return(
        <>
          <ul>
            {
                users.map(user=>(
                    <li key={user.id}>{user.name}</li>
                ))
            }
          </ul>
        </>
    )
}
export default UseCust