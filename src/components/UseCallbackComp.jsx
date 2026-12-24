import React from "react";
import { useCallback, useState } from "react";
import "../styles/App.css";
import SkillList from "./SkillList";

const UseCallbackComp = () => {
  const [skills, setSkills] = useState(["HTML", "CSS", "JavaScript", "React"]);
  const [input, setInput] = useState("");

  const addSkill = useCallback(() => {
    const newSkill = input.trim();
    if (!newSkill) return;

    if (
      skills.some((skill) => skill.toLowerCase() === newSkill.toLowerCase())
    ) {
        
        alert("this skill already added")
      return;
    }

    setSkills((prev) => [...prev, newSkill]);
    
    setInput("");
  }, [input, skills]);

  const deleteSkill = useCallback((skillToDelete) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToDelete));
  }, []);

  return (
    <div>
      <h1 id="heading">Skills</h1>

      <input
        id="skill-input"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter skill"
      />

      <button id="skill-add-btn" onClick={addSkill}>
        Add Skill
      </button>

      <SkillList skills={skills} deleteSkill={deleteSkill} />
    </div>
  );
};

export default UseCallbackComp;
