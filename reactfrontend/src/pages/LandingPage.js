import React from "react";
import LandingPageGuest from "./LandingPageGuest";
import LandingPageWelcome from "./LandingPageWelcome";

export default function LandingPage({ isLoggedIn, user }) {
  if (isLoggedIn && user) {
    return <LandingPageWelcome user={user} />;
  }
  return <LandingPageGuest />;
}