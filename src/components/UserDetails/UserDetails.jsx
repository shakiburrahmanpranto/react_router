import React from "react";
import { useLoaderData, useParams } from "react-router";
const UserDetails = () => {
  const user = useLoaderData();

  const { name } = user;

  const { userId } = useParams();
  console.log(userId);

  return (
    <div>
      <h2>This is user details</h2>
      <h3>Name : {name}</h3>
    </div>
  );
};

export default UserDetails;
