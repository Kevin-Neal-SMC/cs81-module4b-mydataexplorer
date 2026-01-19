// https://github.com/Kevin-Neal-SMC/cs81-module4b-mydataexplorer
// Friday will have the most screen time.
// Wednesday will have the best focus day.
// More caffeine more or less helps.
console.log('Analyzing Kevin\'s Data Journal...\n');

const weekData = [
    { day: 'Monday',    sleepHours: 7,   screenTime: 5, mood: 'productive', caffeineIntake: 2, focusLevel: 8 },
    { day: 'Tuesday',   sleepHours: 6.5, screenTime: 6, mood: 'tired',       caffeineIntake: 3, focusLevel: 6 },
    { day: 'Wednesday', sleepHours: 6.5,   screenTime: 1, mood: 'productive', caffeineIntake: 2, focusLevel: 9 },
    { day: 'Thursday',  sleepHours: 7.2, screenTime: 4, mood: 'stressed',    caffeineIntake: 4, focusLevel: 5 },
    { day: 'Friday',    sleepHours: 6.8, screenTime: 7, mood: 'productive', caffeineIntake: 3, focusLevel: 7 },
    { day: 'Saturday',  sleepHours: 8,   screenTime: 3, mood: 'relaxed',     caffeineIntake: 1, focusLevel: 8 },
    { day: 'Sunday',    sleepHours: 7.5, screenTime: 2, mood: 'relaxed',     caffeineIntake: 1, focusLevel: 7 }
];

function findHighestScreenTime() {
    let highest = weekData[0];
    for (let day of weekData) {
        if (day.screenTime > highest.screenTime) {
            highest = day;
        }
    }
    return `${highest.day} (${highest.screenTime} hrs)`;
}

function averageSleep() {
    let total = 0;
    for (let day of weekData) {
        total += day.sleepHours;
    }
    return (total / weekData.length).toFixed(1);
}

function mostFrequentMood() {
    const counts = {};
    for (let day of weekData) {
        if (!counts[day.mood]) {
            counts[day.mood] = 1;
        } else {
            counts[day.mood]++;
        }
    }

    let maxMood = null;
    let maxCount = 0;
    for (let mood in counts) {
        if (counts[mood] > maxCount) {
            maxMood = mood;
            maxCount = counts[mood];
        }
    }
    return maxMood;
}

function totalCups() {
    let total = 0;
    for (let day of weekData) {
        total += day.caffeineIntake;
    }
    return total;
}

function mostFocusedDay() {
    let highest = weekData[0];
    for (let day of weekData) {
        if (day.focusLevel > highest.focusLevel) {
            highest = day;
        }
    }
    return `${highest.day} (${highest.focusLevel})`;
}

console.log('Most screen time:', findHighestScreenTime());
console.log('Average sleep:', averageSleep(), 'hrs');
console.log('Most frequent mood:', mostFrequentMood());
console.log('Total caffeine cups:', totalCups(), 'cups');
console.log('Highest focus level:', mostFocusedDay());