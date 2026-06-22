import { useMyContext } from "../MyContext";

const F = () => {
  const { count, setCount } = useMyContext();
  return (
    <>
      <div className="bg-amber-100 p-7">
        <h1>F</h1>
        <button
          className="border p-2 px-4 rounded-2xl bg-blue-500 text-white"
          onClick={() => setCount(count + 1)}
        >
          Increament
        </button>
      </div>
    </>
  );
};

export default F;
