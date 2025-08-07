import { client } from "@repo/db/client";

export default async function Home() {
  const user = await client.user.findFirst();

  console.log(user);
  return (
    <>
      <div className="container ">
        <h1>Home</h1>
        <p>{user?.username}</p>
        <p>{user?.password}</p>
      </div>
    </>
  );
}
