import { useEffect } from "react";
import { Log } from "./utils/logger";

export default function App() {
  return (
    <div>
      <h1>Notification Management System</h1>

      <h2>Top 10 Unread Notifications</h2>

      <ul>
        <li>Placement Drive - Amazon Hiring</li>
        <li>Semester Results Published</li>
        <li>College Cultural Event</li>
      </ul>
    </div>
  );
}