export interface SchoolClass {
    classId: string;
    schoolCode: string;
    className: string;
    progressLevel: string; // e.g. Form 1, Grade 7
    learnersCount: number;
    classTeacherId?: string;
}

export interface StudentAttendance {
    attendanceId: string;        // Unique record ID
    studentId: string;           // Link to Student
    schoolCode: string;          // School identifier
    progressLevel: string;       // e.g. Grade 7, Form 1
    className: string;           // e.g. A, Blue, North Wing
    attendanceDate: string;      // ISO date string (YYYY-MM-DD)
    status: 'Present' | 'Absent'; // Attendance status
    markedBy?: string;           // Teacher/staff ID who marked attendance
    remarks?: string;            // Optional notes (reason for absence, etc.)
    dateCreated?: string;        // Record creation date
    dateUpdated?: string;        // Last update date
}
