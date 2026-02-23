import React from "react";
import { Link, useNavigate } from "react-router";

const Post = ({ post }) => {
  const { id, title } = post;

  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/posts/${id}`);
  };

  return (
    <div style={{ border: "2px solid red" }}>
      <h2>{id}</h2>
      <p>Title : {title}</p>
      <Link to={"/posts/${id}"}>
        <button>Show details</button>
      </Link>
      <button onClick={handleNavigate}>Details of : {id}</button>
    </div>
  );
};

export default Post;
