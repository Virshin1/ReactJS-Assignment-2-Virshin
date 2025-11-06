import React, { useState } from "react";

// Simple controlled input component that reports a student object to the parent
function StudentInput({ onAdd }) {
	const [name, setName] = useState("");
	const [age, setAge] = useState("");
	const [course, setCourse] = useState("");

	function handleSubmit(e) {
		e.preventDefault();
		const student = { 
			id: Date.now(), name, age, course 
		};
		if (typeof onAdd === "function") onAdd(student);
		setName("");
		setAge("");
		setCourse("");
	}

	return (
		<form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
			<input
				placeholder="Name"
				value={name}
				onChange={(e) => setName(e.target.value)}
				style={{ marginRight: 6 }}
			/>
			<input
				placeholder="Age"
				value={age}
				onChange={(e) => setAge(e.target.value)}
				style={{ marginRight: 6, width: 80 }}
			/>
			<input
				placeholder="Course"
				value={course}
				onChange={(e) => setCourse(e.target.value)}
				style={{ marginRight: 6 }}
			/>
			<button type="submit">Add Student</button>
		</form>
	);
}

export default StudentInput;

