import { Image, Video } from "lucide-react";

const PostCreator = () => {
  return (
    <div className="bg-gray-100 p-4 rounded-xl flex flex-col gap-3">
      {/* Top Row: PFP + Input + Post button */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-300"></div>
        <input
          type="text"
          placeholder="What's on your mind?"
          className="flex-1 px-3 py-2 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-400"
        />
        <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
          Post
        </button>
      </div>

      {/* Bottom Row: Photo & Video options */}
      <div className="flex items-center gap-4 text-gray-600 text-sm border-t border-gray-300 pt-2">
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition">
          <Image className="w-4 h-4" />
          <span>Photo</span>
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition">
          <Video className="w-4 h-4" />
          <span>Video</span>
        </div>
      </div>
    </div>
  );
};

export default PostCreator;
