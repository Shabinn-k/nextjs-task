import { GetServerSideProps ,InferGetServerSidePropsType} from "next";

type User={
  id:number
  name:string
}

export const getServer = (async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  const user: User = await res.json()
  return { props: { user } }
}) satisfies GetServerSideProps<{ user: User }>


export default function MAin({
  user,
}: InferGetServerSidePropsType<typeof getServer>) {
  return (
    <div>
      <p>{user.id}</p>
    </div>
  )
}
