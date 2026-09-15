// school.models.ts

export interface School {
  schoolId: string;
  name: string;
  schoolCode?: string;
  type: string;            // Primary, Secondary, College
  ownershipType?: string;  // Public, Private, Mission
  establishedYear?: string;
  accreditationStatus?: string;
  registrationStatus: string;
  hubId: string;
}

export interface SchoolContact {
  contactId: string;
  schoolId: string;
  address?: string;
  location: string;
  phoneNumber?: string;
  email?: string;
  website?: string;
}

export interface SchoolStats {
  statsId: string;
  schoolId: string;
  enrollmentCount?: string;
  teacherCount?: string;
  digitalLearning?: boolean;
  complianceCertificate?: string;
  lastInspectionDate?: string; // ISO date string
  rating?: string;
}

export interface SchoolFacility {
  facilityId: string;
  schoolId: string;
  facilityName: string;
}

export interface SchoolProgram {
  programId: string;
  schoolId: string;
  programName: string;
}

export interface SchoolMedia {
  mediaId: string;
  schoolId: string;
  logoUrl?: string;
  bannerImageUrl?: string;
  galleryImageUrl?: string;
}

export interface Student {
  studentId: string;
  schoolCode: string;
  firstName: string;
  lastName: string;
  gender?: string;
  birthDate?: string;     // ISO date string
  enrollmentDate?: string;  // ISO date string
  progressLevel?: string;      // e.g. Form 1, Grade 7
  className?: string;        // e.g. A, Blue, North Wing
  status?: string;          // Active, Graduated, Transferred
  dateCreated?: string;     // ISO date string
  dateUpdated?: string;     // ISO date string
}

export interface Staff {
  staffId: string;
  schoolId: string;
  firstName: string;
  lastName: string;
  gender?: string;
  dateOfBirth?: string;     // ISO date string
  hireDate?: string;        // ISO date string
  role: string;             // Teacher, Administrator, Support
  department?: string;      // Science, Arts, Administration
  status?: string;          // Active, Retired, On Leave
}


export class User {
  constructor(
    public firstName: string = '',
    public lastName: string = '',
    public registrationId: string = '',
    public password: string = ''
  ) {}
}
  export class Subject {
    constructor(
      public id: string = '',
      public schoolCode: string = '',
      public name: string = '',
      public class_level: string = '',
      public status: string = '',
    ) {}  
  }
    export interface Subject_Teacher  {
      subjectId: string;
      teacherId: string;
    }


  
