// src/mbtiData.js
export const rounds = [
    {
        id: "EI",
        title: "E vs I (Energy)",
        description: "How you recharge and interact",
        questions: [
            {
                text: "After a long day, what gives you energy?",
                options: [
                    { label: "Being with people", type: "E" },
                    { label: "Being alone", type: "I" }
                ]
            },
            {
                text: "In a group, you usually…",
                options: [
                    { label: "Talk quickly and openly", type: "E" },
                    { label: "Listen first, then speak", type: "I" }
                ]
            },
            {
                text: "When you have a new idea, you…",
                options: [
                    { label: "Share it immediately", type: "E" },
                    { label: "Think about it alone first", type: "I" }
                ]
            },
            {
                text: "Weekend plan you prefer:",
                options: [
                    { label: "Going out / social events", type: "E" },
                    { label: "Staying home / quiet time", type: "I" }
                ]
            }
        ]
    },
    {
        id: "SN",
        title: "S vs N (Information)",
        description: "How you see the world",
        questions: [
            {
                text: "You focus more on…",
                options: [
                    { label: "Facts and real details", type: "S" },
                    { label: "Ideas and possibilities", type: "N" }
                ]
            },
            {
                text: "When learning something new, you want…",
                options: [
                    { label: "Clear examples", type: "S" },
                    { label: "Big-picture meaning", type: "N" }
                ]
            },
            {
                text: "What describes you better?",
                options: [
                    { label: "Practical and realistic", type: "S" },
                    { label: "Imaginative and creative", type: "N" }
                ]
            },
            {
                text: "When solving problems, you…",
                options: [
                    { label: "Use past experience", type: "S" },
                    { label: "Try new, unusual options", type: "N" }
                ]
            }
        ]
    },
    {
        id: "TF",
        title: "T vs F (Decision)",
        description: "How you make choices",
        questions: [
            {
                text: "Your decisions are based on…",
                options: [
                    { label: "Logic and facts", type: "T" },
                    { label: "People and feelings", type: "F" }
                ]
            },
            {
                text: "In arguments, you prefer…",
                options: [
                    { label: "Being direct and honest", type: "T" },
                    { label: "Keeping harmony", type: "F" }
                ]
            },
            {
                text: "What matters more?",
                options: [
                    { label: "Truth", type: "T" },
                    { label: "Kindness", type: "F" }
                ]
            },
            {
                text: "When giving feedback, you…",
                options: [
                    { label: "Say what needs to improve", type: "T" },
                    { label: "Encourage and support", type: "F" }
                ]
            }
        ]
    },
    {
        id: "JP",
        title: "J vs P (Lifestyle)",
        description: "How you organize life",
        questions: [
            {
                text: "Your schedule is…",
                options: [
                    { label: "Planned and structured", type: "J" },
                    { label: "Flexible and open", type: "P" }
                ]
            },
            {
                text: "You prefer to finish tasks…",
                options: [
                    { label: "Early", type: "J" },
                    { label: "Last minute", type: "P" }
                ]
            },
            {
                text: "When making plans, you…",
                options: [
                    { label: "Decide quickly", type: "J" },
                    { label: "Keep options open", type: "P" }
                ]
            },
            {
                text: "Your desk/workspace is…",
                options: [
                    { label: "Organized", type: "J" },
                    { label: "Messy but functional", type: "P" }
                ]
            }
        ]
    }
];

export const typeDescriptions = {
    E: "Extraversion: Get energy from people and interaction",
    I: "Introversion: Recharge alone and in quiet",
    S: "Sensing: Prefer concrete facts and details",
    N: "Intuition: Prefer ideas and possibilities",
    T: "Thinking: Use logic and objective analysis",
    F: "Feeling: Focus on values and people",
    J: "Judging: Like structure and clear plans",
    P: "Perceiving: Like flexibility and spontaneity"
};
