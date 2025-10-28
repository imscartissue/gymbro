import React, { useEffect, useState, useRef } from "react";
import api from "../api";

interface User {
  pfp_url: string;
  id: number;
  username: string;
  email?: string;
}

interface Friend {
  id: number;
  username: string;
}

interface Post {
  id: number;
  user_id: number;
  content: string | null;
  media_url: string | null;
  media_type: string | null;
  created_at: string;
}

const ProfileAnalytics: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [uploadingPfp, setUploadingPfp] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Fetch user info from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser: User = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchFriends(parsedUser.id);
      fetchPosts(parsedUser.id);
    } else {
      setLoading(false);
    }
  }, []);

  // Profile picture upload
  const handlePfpChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("pfp", file);

    setUploadingPfp(true);
    try {
      await api.put("/user/pfp", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Profile picture updated!");
    } catch (err) {
      console.error("Error uploading pfp:", err);
      alert("Failed to upload profile picture. Try again later.");
    } finally {
      setUploadingPfp(false);
    }
  };

  // Fetch friends
  const fetchFriends = async (userId: number) => {
    try {
      const res = await api.get<Friend[]>(`/friends/${userId}`);
      setFriends(res.data);
    } catch (err) {
      console.error("Error fetching friends:", err);
    }
  };

  // Fetch posts
  const fetchPosts = async (userId: number) => {
    try {
      const res = await api.get<Post[]>(`/posts/${userId}`);
      setPosts(res.data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setLoading(false);
    }
  };

  // Delete post
  const handleDeletePost = async (postId: number) => {
    if (!user) return;
    const confirmDelete = confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;

    setDeleting(postId);
    try {
      await api.delete(`/posts/${postId}`, {
        data: { user_id: user.id },
      });
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch (err) {
      console.error("Error deleting post:", err);
      alert("Failed to delete post. Try again later.");
    } finally {
      setDeleting(null);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!user) return <div className="text-center mt-10">Please log in.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 rounded-xl shadow-md">
      {/* Header */}
      <div className="flex justify-between items-center w-full mb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={
                user?.pfp_url ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user?.username || "User"
                )}`
              }
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover border"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-full hover:bg-gray-600"
            >
              ✎
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={handlePfpChange}
            />
          </div>

          <div>
            <h1 className="text-2xl font-bold">{user?.username}</h1>
            {uploadingPfp && (
              <p className="text-sm text-gray-500">Uploading...</p>
            )}
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Friends Section */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Friends</h2>
        {friends.length === 0 ? (
          <p className="text-gray-500">No friends yet 🫤</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {friends.map((friend) => (
              <div
                key={friend.id}
                className="flex flex-col items-center bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition"
              >
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    friend.username
                  )}&background=random`}
                  alt={friend.username}
                  className="w-16 h-16 rounded-full mb-2"
                />
                <p className="font-medium">{friend.username}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Posts Section */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Posts</h2>
        {posts.length === 0 ? (
          <p className="text-gray-500">No posts yet 📭</p>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition"
              >
                {post.content && <p className="mb-2">{post.content}</p>}

                {post.media_url &&
                  (post.media_type === "image" ? (
                    <img
                      src={post.media_url}
                      alt="Post media"
                      className="rounded-lg max-h-80 object-cover mb-2"
                    />
                  ) : (
                    <video
                      controls
                      src={post.media_url}
                      className="rounded-lg max-h-80 mb-2"
                    />
                  ))}

                <div className="flex justify-between items-center text-xs text-gray-500">
                  <p>Posted on {new Date(post.created_at).toLocaleString()}</p>
                  <button
                    disabled={deleting === post.id}
                    onClick={() => handleDeletePost(post.id)}
                    className="text-red-500 hover:text-red-600 font-medium"
                  >
                    {deleting === post.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileAnalytics;
