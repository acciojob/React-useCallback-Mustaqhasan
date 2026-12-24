import React from "react";

const SkillList = React.memo(({ skills, deleteSkill }) => {
  console.log("SkillList rendered");

  return (
    <ul>
      {skills.map((skill, index) => (
        <li
          key={index}
          id={`skill-number-${index}`}
          onClick={() => deleteSkill(skill)}
        >
          {skill}
        </li>
      ))}
    </ul>
  );
});


export default SkillList;