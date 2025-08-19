const generateTimetable = require('./generatetimetable');

async function test() {
    try {
        const timetable = await generateTimetable();
        console.log("===== GENERATED TIMETABLE =====");
        timetable.forEach((exam, index) => {
            console.log(
                `${index + 1}. ${exam.subject_code} - ${exam.subject_name} | Date: ${exam.exam_date} | Slot: ${exam.time_slot}`
            );
        });
    } catch (err) {
        console.error("Error generating timetable:", err);
    } finally {
        process.exit();
    }
}

test();
