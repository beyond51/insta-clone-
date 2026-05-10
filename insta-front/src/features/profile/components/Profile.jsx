import axios from "axios";
import React, { useEffect, useState } from "react";
import { Edit, Grid3X3, Tag, Video, Repeat2 } from "lucide-react";
import PostForm from "./PostForm";

const Profile = ({ user }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH POSTS
  const fetchPosts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `http://localhost:3000/api/post/get/${user?._id}`,
      );

      setPosts(res.data.posts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchPosts();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row items-center justify-center gap-6 p-5">
      {/* PROFILE CARD */}
      <div className="bg-white shadow-xl rounded-3xl w-full max-w-4xl overflow-hidden">
        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row gap-8 p-8">
          {/* PROFILE IMAGE */}
          <div className="flex justify-center">
            <img
              className="h-36 w-36 rounded-full object-cover border-4 border-green-500 shadow-md"
              src={
                user?.profilepic ||
                "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
              }
              alt="profile"
            />
          </div>

          {/* USER INFO */}
          <div className="flex-1 flex flex-col gap-5">
            {/* USERNAME + BUTTONS */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h1 className="text-3xl font-bold text-gray-800">
                {user?.username}
              </h1>

              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-xl transition-all">
                  <Edit size={18} />
                  Edit Profile
                </button>

                <button className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-xl transition-all">
                  Share Profile
                </button>
              </div>
            </div>

            {/* STATS */}
            <div className="flex gap-8 text-gray-700 text-lg">
              <h1>
                <span className="font-bold">{posts.length}</span> posts
              </h1>

              <h1>
                <span className="font-bold">
                  {user?.followers?.length || 0}
                </span>{" "}
                followers
              </h1>

              <h1>
                <span className="font-bold">
                  {user?.following?.length || 0}
                </span>{" "}
                following
              </h1>
            </div>

            {/* NAME + BIO */}
            <div>
              <h2 className="font-semibold text-lg">{user?.name}</h2>

              <p className="text-gray-600">{user?.bio || "No bio available"}</p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="border-t border-b bg-white">
          <div className="flex justify-center gap-10 py-4 text-gray-600">
            <button className="flex items-center gap-2 font-semibold border-b-2 border-black pb-1">
              <Grid3X3 size={18} />
              Posts
            </button>

            <button className="flex items-center gap-2 hover:text-black transition-all">
              <Video size={18} />
              Reels
            </button>

            <button className="flex items-center gap-2 hover:text-black transition-all">
              <Repeat2 size={18} />
              Reposts
            </button>

            <button className="flex items-center gap-2 hover:text-black transition-all">
              <Tag size={18} />
              Tags
            </button>
          </div>
        </div>

        {/* POSTS GRID */}
        <div className="p-3">
          {loading ? (
            <div className="flex items-center justify-center h-60">
              <h1 className="text-gray-500 text-lg">Loading posts...</h1>
            </div>
          ) : posts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-60 gap-3">
              <h1 className="text-2xl font-semibold text-gray-700">
                No Posts Yet
              </h1>

              <p className="text-gray-500">Start sharing your moments 🚀</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {posts.map((elem) => (
                <div
                  key={elem._id}
                  className="group relative overflow-hidden rounded-xl"
                >
                  <img
                    className="h-60 w-full object-cover group-hover:scale-105 transition-all duration-300"
                    src={elem.imageurl[0]}
                    alt={elem.caption}
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                    <p className="text-white text-sm font-medium px-3 text-center">
                      {elem.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* POST FORM */}
      <PostForm />
    </div>
  );
};

export default Profile;
