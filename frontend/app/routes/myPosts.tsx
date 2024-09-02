import axios from "axios";
import { useEffect, useState } from "react";
import Post from "../interfaces/post";
import "../sass/main.css";
import Navigation from "../layouts/Navigation";

export default function MyPosts() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    axios.get<{ posts: Post[] }>("http://localhost:3000/posts").then(
      (response) => {
        console.log("Response data:", response.data);
        setPosts(response.data.posts);
      },
      (error) => {
        console.error("There was an error fetching the posts:", error);
      }
    );
  }, []);

  return (
    <div>
      <Navigation />
      <div className="myPosts">
        <h1 className="myPosts__title">My Posts</h1>
        <div className="myPosts__container">
          {posts.map((post) => (
            <div className="myPosts__container__content" key={post.title}>
              <h2>{post.title}</h2>
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
              {post.pollOptions && post.pollOptions.length > 0 && (
                <ul>
                  {post.pollOptions.map((option: string, index: number) => (
                    <li key={index}>{option}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
