const Leaderboard = () => {
  // placeholder data
  const leaders = [
    { id: 1, name: "Jake", score: 120 },
    { id: 2, name: "Chris", score: 115 },
    { id: 3, name: "Mike", score: 110 },
  ];

  return (
    <div className="bg-gray-100 p-4 rounded-xl shadow-sm">
      <h2 className="font-bold text-lg mb-3">Leaderboard</h2>
      <ul className="flex flex-col gap-2">
        {leaders.map((user, index) => (
          <li
            key={user.id}
            className="flex justify-between items-center bg-white p-2 rounded-md shadow-sm"
          >
            <span>
              {index + 1}. {user.name}
            </span>
            <span className="text-red-500 font-semibold">{user.score}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;
