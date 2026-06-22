import { useMyContext } from "../MyContext";

const E = () => {
  const { count, setCount } = useMyContext();
  return (
    <>
      <div className="bg-blue-100 p-7">
        <h1>E</h1>
        <p>{count}</p>
      </div>
    </>
  );
};

export default E;
