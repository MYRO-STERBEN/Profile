import React from "react";
import profilePic from "../assets/profile.jpg";
import Card from "react-bootstrap/Card";


function Profile() {
  return (
    <div className="profile-page">
      <Card className="shadow-sm p-4 text-center">
        <Card.Img
          variant="top"
          src={profilePic}
          className="profile-pic mb-3"
          style={{ width: "250px", height: "250px", borderRadius: "100%", margin: "0 auto" }}
        />
        <Card.Body>
          <Card.Title>Abdul Mumit Sazid</Card.Title>
          <Card.Text><strong>Email:</strong> sazid.cse.20230104140@gmail.com</Card.Text>
          <Card.Text><strong>Date Joined:</strong> 1st January 2023</Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Profile;

