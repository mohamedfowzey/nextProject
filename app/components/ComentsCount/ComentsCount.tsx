interface Comment {
    postId:number,
    id:number,
    email:string,
    name:string,
    body:string
}
export default async function ComentsCount({postId}:{postId:number}) {
    const comentsRes = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`,{next:{revalidate:30}})
    const coments:Comment[] = await comentsRes.json();
    const commentsCount = coments.length
  return (
    <div>{commentsCount}</div>
  )
}
