// ...existing code...
import React from 'react';

export default function StudentRender({ items = [] }) {
  if (!items || items.length === 0) {
    return (
      <div>
        <p>No students yet</p>
      </div>
    );
  }

  return (
    <div>
      <ul>
        {items.map((student) => (
          <li key={student.id}>
            {student.name} — {student.age} — {student.course}
          </li>
        ))}
      </ul>
    </div>
  );
}
// ...existing code...