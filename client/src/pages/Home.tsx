import { useAuthContext } from "../contexts/authContext";

function Home() {
  const { token } = useAuthContext();
  console.log(token);
  return <div>Home</div>;
}

export default Home;
