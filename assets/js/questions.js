/* Source-faithful activity registry — Unit One, Lesson 7.
   All educational text, prompts, options and answer keys are taken only from the supplied source PDF. */
(function () {
  "use strict";

  const activities = [
    {
      id: "circle-correct-sentence-page-16",
      sourcePage: 1,
      sourceExerciseLabel: "تمرين A كتاب النشاط صفحة 16",
      sourceOrder: 1,
      type: "ministerial-comparatives",
      sourceInstruction: "Circle the correct sentence.",
      sourceHintAr: "اختر الجملة الصحيحة.",
      tasks: [
        {
          number: 1,
          kind: "choice",
          before: "The government spends millions on ",
          options: [
            "anti-smoking campaigns",
            "people who have made themselves ill",
            "people who never take exercise"
          ],
          after: ".",
          id: "a16-1",
          answer: "people who have made themselves ill"
        },
        {
          number: 2,
          kind: "choice",
          before: "Because of their bad diet, 60% of British people ",
          options: [
            "are diabetic",
            "are overweight and could get diabetes",
            "are very unhealthy"
          ],
          after: ".",
          id: "a16-2",
          answer: "are overweight and could get diabetes"
        },
        {
          number: 3,
          kind: "choice",
          before: "People ",
          options: [
            "no longer take enough exercise",
            "watch TV all day long",
            "should stop using their cars"
          ],
          after: ".",
          id: "a16-3",
          answer: "no longer take enough exercise"
        },
        {
          number: 4,
          kind: "choice",
          before: "Smoking ",
          options: [
            "is a dirty habit",
            "is a very expensive habit",
            "is destroying a lot of people’s health"
          ],
          after: ".",
          id: "a16-4",
          answer: "is destroying a lot of people’s health"
        },
        {
          number: 5,
          kind: "choice",
          before: "The government shouldn’t pay for people’s healthcare ",
          options: [
            "unless they take proper care of themselves",
            "unless they have children",
            "unless they and their children are unhealthy"
          ],
          after: ".",
          id: "a16-5",
          answer: "unless they take proper care of themselves"
        }
      ]
    },
    {
      id: "text-completion-page-17",
      sourcePage: 3,
      sourceExerciseLabel: "تمرين C كتاب النشاط صفحة 17",
      sourceOrder: 2,
      type: "inline-forms",
      sourceInstruction: "Complete the sentences with a word or number from the text on page 12 of the Student’s Book.",
      sourceHintAr: "أكمل الجمل بكلمة أو رقم من نص صفحة 12 من كتاب الطالب.",
      lines: [
        {
          number: 1,
          parts: ["Dr Ramzi argues that many ", " are due to bad habits."],
          blanks: [{ id: "c17-1", answer: "illnesses", size: 10 }]
        },
        {
          number: 2,
          parts: ["There are more and more ", " in the UK every year."],
          blanks: [{ id: "c17-2", answer: "diabetics", size: 10 }]
        },
        {
          number: 3,
          parts: ["", " per cent of British people are at risk of becoming diabetic."],
          blanks: [{ id: "c17-3", answer: "60%", size: 4 }]
        },
        {
          number: 4,
          parts: ["Dr Ramzi says that, in the past, people used to ", " or cycle more."],
          blanks: [{ id: "c17-4", answer: "walk", size: 5 }]
        },
        {
          number: 5,
          parts: ["He argues that exercise keeps your ", " in good shape."],
          blanks: [{ id: "c17-5", answer: "heart", size: 6 }]
        },
        {
          number: 6,
          parts: ["He believes that ", " is the worst habit for your health."],
          blanks: [{ id: "c17-6", answer: "smoking", size: 8 }]
        },
        {
          number: 7,
          parts: ["He argues that those who don’t take care of themselves should pay for their own ", "."],
          blanks: [{ id: "c17-7", answer: "healthcare", size: 11 }]
        }
      ]
    },
    {
      id: "definitions-page-17",
      sourcePage: 4,
      sourceExerciseLabel: "تمرين D كتاب النشاط صفحة 17",
      sourceOrder: 3,
      type: "inline-forms",
      sourceInstruction: "Complete the definitions with words from the text on page 12.",
      sourceHintAr: "أكمل التعاريف بكلمات من نص صفحة 12.",
      lines: [
        {
          number: 1,
          parts: ["", " (noun) = what you eat"],
          blanks: [{ id: "d17-1", answer: "diet", size: 5 }]
        },
        {
          number: 2,
          parts: ["", " (adjective) = weighing more than you should"],
          blanks: [{ id: "d17-2", answer: "overweight", size: 11 }]
        },
        {
          number: 3,
          parts: ["", " (adjective) = when you do something often"],
          blanks: [{ id: "d17-3", answer: "regular", size: 8 }]
        },
        {
          number: 4,
          parts: ["", " (noun) = the part of your body responsible for breathing"],
          blanks: [{ id: "d17-4", answer: "lungs", size: 6 }]
        },
        {
          number: 5,
          parts: ["", " (noun) = people who don’t smoke"],
          blanks: [{ id: "d17-5", answer: "non-smokers", size: 12 }]
        },
        {
          number: 6,
          parts: ["", " (phrasal verb) = to raise (children)"],
          blanks: [{ id: "d17-6", answer: "bring up", size: 9 }]
        }
      ]
    }
  ];

  function componentsForActivity(activity) {
    if (activity.type === "inline-forms") {
      return activity.lines.flatMap((line) => line.blanks.map((blank) => ({
        id: blank.id,
        kind: "inline",
        answer: blank.answer
      })));
    }
    if (activity.type === "ministerial-comparatives") {
      return activity.tasks.flatMap((task) => {
        if (task.kind === "choice") return [{ id: task.id, kind: "choice", answer: task.answer }];
        if (task.kind === "rewrite") return [{ id: `task-full-${task.number}`, kind: "written", answer: task.answer }];
        return task.blanks.map((blank) => ({ id: blank.id, kind: "inline", answer: blank.answer }));
      });
    }
    return [];
  }

  const allComponents = activities.flatMap((activity) => {
    activity.components = componentsForActivity(activity);
    return activity.components;
  });

  /* 18 visible source answer components. 10 × 6 marks + 8 × 5 marks = 100.00. */
  allComponents.forEach((component, index) => {
    component.maxMarks = index < 10 ? 6.00 : 5.00;
  });

  activities.forEach((activity) => {
    activity.maxMarks = Number(activity.components.reduce((total, item) => total + item.maxMarks, 0).toFixed(2));
  });

  window.SOURCE_ACTIVITIES = activities;
  window.SOURCE_METADATA = {
    platform: "منصة مدرسي",
    unit: "Unit One",
    lesson: "Lesson 7",
    gradeLevel: "السادس الإعدادي",
    totalActivities: activities.length,
    totalComponents: allComponents.length,
    totalMarks: Number(allComponents.reduce((total, item) => total + item.maxMarks, 0).toFixed(2))
  };
}());
