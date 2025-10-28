import Stories from "./Stories";
import PostCreator from "./PostCreator";
import PostList from "./PostList";

const MiddleFeed = () => {
  return (
    <section className="flex-1 bg-white p-4 mx-4 rounded-lg shadow-sm flex flex-col gap-4">
      {/* Stories */}
      <Stories />

      {/* Post Creator */}
      <PostCreator />

      {/* Posts */}
      <PostList />
    </section>
  );
};

export default MiddleFeed;
