import { useState } from "react";
import { Scene } from "./gallery/Scene";
import { rooms } from "./gallery/rooms";
import "./App.css";

function App() {
  const [activeRoomId, setActiveRoomId] = useState(rooms[0].id);

  return (
    <div className="gallery-app">
      <Scene activeRoomId={activeRoomId} />

      <div className="gallery-overlay">
        <div className="gallery-title">Virtual Gallery</div>
        <nav className="gallery-nav">
          {rooms.map((room) => (
            <button
              key={room.id}
              className={room.id === activeRoomId ? "active" : ""}
              onClick={() => setActiveRoomId(room.id)}
            >
              {room.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default App;
