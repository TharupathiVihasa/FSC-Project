const db = require('./db');

// Wrap db.query in a promise so we can use async/await
function query(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

async function generateTimetable() {
    try {
        // Clear previous timetable
        await query('TRUNCATE TABLE scheduled_exams');
        console.log("🧹 Cleared old timetable from scheduled_exams");

        // Get all subjects from semester 1
        const subjects = await query(
            'SELECT subject_code, subject_name FROM subjects WHERE semester = 1'
        );
        console.log(`📚 Found ${subjects.length} subjects`);

        // Get all student registrations
        const registrations = await query(
            'SELECT student_id, subject_code FROM student_registrations'
        );
        console.log(`👩‍🎓 Found ${registrations.length} registrations`);

        // Get exam slots
        const slots = await query(
            'SELECT time_slot FROM exam_slots'
        );
        console.log(`⏰ Found ${slots.length} available exam slots`);

        let day = 1;
        let timetable = [];

        // Simple algorithm: assign subjects sequentially to days and time slots
        for (let reg of registrations) {
            const subject = subjects.find(s => s.subject_code === reg.subject_code);
            if (!subject) continue;

            const slot = slots[(day - 1) % slots.length].time_slot;

            const examDate = new Date();
            examDate.setDate(examDate.getDate() + (day - 1)); // add days for exam date

            const exam = {
                subject_code: subject.subject_code,
                subject_name: subject.subject_name,
                exam_date: examDate.toISOString().split('T')[0],
                time_slot: slot
            };

            timetable.push(exam);
            console.log(`✅ Scheduled: ${exam.subject_code} - ${exam.subject_name} | ${exam.exam_date} @ ${exam.time_slot}`);

            day += 2; // 1-day gap between exams
        }

        // Insert generated timetable into scheduled_exams table
        const insertPromises = timetable.map(exam =>
            query(
                'INSERT INTO scheduled_exams (subject_code, subject_name, exam_date, time_slot) VALUES (?, ?, ?, ?)',
                [exam.subject_code, exam.subject_name, exam.exam_date, exam.time_slot]
            )
        );

        await Promise.all(insertPromises);

        console.log("🎉 Timetable successfully saved to scheduled_exams!");
        console.table(timetable); // Display as table in console

        return timetable;

    } catch (err) {
        console.error('❌ Error generating timetable:', err);
        throw err;
    }
}

module.exports = generateTimetable;
