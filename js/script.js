"use strict";

// Task: Write a function showExperience that accepts an object containing all the user's data and returns their work experience.

function showExperience(person) {
  const { experience } = person;
  const { years } = experience;

  return years;
}
// -------------------------------------------------

// Task: Write a function showProgrammingLangs that accepts an object and returns a string containing all programming languages and their proficiency levels.
// Each language should be displayed on a new line. If no languages are specified, the function should return an empty string.

function showProgrammingLangs(person) {
  const { languages } = person;
  let result = "";

  languages.forEach((lang) => {
    result += `Language ${lang.lang} is studied at ${lang.progress}%\n`;
  });

  return result;
}
// ----------------------------------------------------

// Task: Create a method called showAgeAndLangs inside the personalPlanPeter object.

// The method should accept an object as an argument and return a string containing the person's age and the programming languages they know. Language names must always be converted to uppercase.

personalPlanPeter.showAgeAndLangs = function (person) {
  const { age, languages } = person;

  const langs = languages.map((lang) => lang.lang.toUpperCase());

  return `I'm ${age} and I know the following languages: ${langs.join(" ")}`;
};

personalPlanPeter.showAgeAndLangs(personalPlanPeter);
