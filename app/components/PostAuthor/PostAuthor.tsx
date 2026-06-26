interface User{
    id:number,
    name:string
}
export default async function PostAuthor({userId}:{userId:number}) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    const user:User = await response.json();

  return (
    <div>{user.name}</div>
  )
}
