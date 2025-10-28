const BrosList = () => {
  // placeholder data
  const bros = [
    { id: 1, name: "Alex", online: true },
    { id: 2, name: "Ryan", online: false },
    { id: 3, name: "Dylan", online: true },
  ];

  return (
    <div className="bg-gray-100 p-4 rounded-xl shadow-sm">
      <h2 className="font-bold text-lg mb-3">Your Bros</h2>
      <ul className="flex flex-col gap-2">
        {bros.map((bro) => (
          <li
            key={bro.id}
            className="flex items-center gap-3 bg-white p-2 rounded-md shadow-sm"
          >
            <div
              className={`w-3 h-3 rounded-full ${
                bro.online ? "bg-green-500" : "bg-gray-400"
              }`}
            ></div>
            <span>{bro.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BrosList;
