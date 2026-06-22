import { useMyContext } from "../MyContext";

const D = () => {
  const data = useMyContext();

  console.log("this is data", data);
  return (
    <>
      <div className="bg-green-200 p-7">
        <h1>D</h1>
        <p>{data.count}</p>
      </div>
    </>
  );
};

export default D;
