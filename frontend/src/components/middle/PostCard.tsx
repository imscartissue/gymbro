interface Post {
  id: number;
  user: string;
  time: string;
  caption: string;
  image?: string;
}

const PostCard = ({ post }: { post: Post }) => {
  return (
    <div className="bg-gray-100 p-4 rounded-xl flex flex-col gap-3">
      {/* User + Time */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-300"></div>
        <div>
          <p className="font-semibold">{post.user}</p>
          <p className="text-sm text-gray-500">{post.time}</p>
        </div>
      </div>

      {/* Caption */}
      <p>{post.caption}</p>

      {/* Image */}
      {post.image && (
        <div className="w-full h-64 bg-gray-300 rounded-lg"></div>
      )}
    </div>
  );
};

export default PostCard;
