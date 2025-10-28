const Stories = () => {
  // later you'll fetch stories via Axios
  const stories = [
    { id: 1, name: "Jake", image: "/placeholder.jpg" },
    { id: 2, name: "Mike", image: "/placeholder.jpg" },
    { id: 3, name: "Chris", image: "/placeholder.jpg" },
  ];

  return (
    <div className="bg-gray-100 p-3 rounded-xl flex gap-3 overflow-x-auto">
      {stories.map((story) => (
        <div
          key={story.id}
          className="flex flex-col items-center text-center cursor-pointer"
        >
          <div className="w-16 h-16 rounded-full bg-gray-300"></div>
          <p className="text-sm mt-1">{story.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Stories;
