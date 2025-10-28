import PostCard from "./PostCard";

const PostList = () => {
  // later you'll fetch this data via Axios
  const posts = [
    {
      id: 1,
      user: "Jake",
      time: "2h ago",
      caption: "Crushed leg day 🦵🔥",
      image: "/placeholder.jpg",
    },
    {
      id: 2,
      user: "Chris",
      time: "5h ago",
      caption: "Chest pump was unreal today 💪",
      image: "/placeholder.jpg",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;
