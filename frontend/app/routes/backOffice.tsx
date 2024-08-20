import CreatePost from "../features/createPost";
import Navigation from "../layouts/Navigation";

import "../sass/main.css";

export default function BackOffice() {
  return (
    <div className="">
      <Navigation />
      <div className="content">
        <h1 className="content__title">Create a post</h1>
        <CreatePost />
      </div>
    </div>
  );
}
