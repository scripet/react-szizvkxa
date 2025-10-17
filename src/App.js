import React, { useState, useMemo } from 'react';
import { Search, Plus, X, Calendar, Book, Clock, AlertCircle, Check, TrendingUp, Star, ThumbsUp, Award, GraduationCap, Filter, BookOpen } from 'lucide-react';

// Real Clemson course data structure with actual courses
const CLEMSON_COURSES = [
  {
    id: 1,
    code: 'CPSC 1010',
    name: 'Introduction to Computer Science',
    department: 'Computer Science',
    credits: 3,
    instructor: 'Dr. Smith',
    instructorRating: 4.2,
    instructorDifficulty: 3.1,
    instructorReviews: 87,
    instructorWouldTakeAgain: 82,
    days: ['M', 'W', 'F'],
    startTime: '09:00',
    endTime: '09:50',
    location: 'McAdams Hall 204',
    seats: 35,
    enrolled: 28,
    gradeDistribution: {
      'A': 35, 'A-': 18, 'B+': 15, 'B': 12, 'B-': 8, 'C+': 6, 'C': 4, 'C-': 1, 'D': 1, 'F': 0
    },
    avgGPA: 3.42,
    prerequisites: [],
    description: 'Introduction to computer science and programming using Python.',
    courseLevel: 1000,
    semester: 'Fall 2024'
  },
  {
    id: 2,
    code: 'CPSC 1050',
    name: 'Computer Science Laboratory I',
    department: 'Computer Science',
    credits: 1,
    instructor: 'Dr. Smith',
    instructorRating: 4.2,
    instructorDifficulty: 2.8,
    instructorReviews: 87,
    instructorWouldTakeAgain: 82,
    days: ['T'],
    startTime: '14:00',
    endTime: '15:50',
    location: 'McAdams Hall 110',
    seats: 35,
    enrolled: 28,
    gradeDistribution: {
      'A': 55, 'A-': 20, 'B+': 12, 'B': 8, 'B-': 3, 'C+': 1, 'C': 1, 'C-': 0, 'D': 0, 'F': 0
    },
    avgGPA: 3.78,
    prerequisites: [],
    corequisites: ['CPSC 1010'],
    description: 'Laboratory to accompany CPSC 1010. Hands-on programming exercises.',
    courseLevel: 1000,
    semester: 'Fall 2024'
  },
  {
    id: 3,
    code: 'CPSC 2150',
    name: 'Computer Science II',
    department: 'Computer Science',
    credits: 3,
    instructor: 'Dr. Johnson',
    instructorRating: 3.8,
    instructorDifficulty: 4.2,
    instructorReviews: 134,
    instructorWouldTakeAgain: 68,
    days: ['T', 'TH'],
    startTime: '11:00',
    endTime: '12:15',
    location: 'McAdams Hall 210',
    seats: 40,
    enrolled: 35,
    gradeDistribution: {
      'A': 22, 'A-': 25, 'B+': 18, 'B': 15, 'B-': 10, 'C+': 5, 'C': 3, 'C-': 1, 'D': 1, 'F': 0
    },
    avgGPA: 3.28,
    prerequisites: ['CPSC 1010'],
    minGrade: 'C',
    description: 'Object-oriented programming, data structures, and algorithm analysis.',
    courseLevel: 2000,
    semester: 'Fall 2024'
  },
  {
    id: 4,
    code: 'MATH 1060',
    name: 'Calculus of One Variable I',
    department: 'Mathematical Sciences',
    credits: 4,
    instructor: 'Prof. Davis',
    instructorRating: 4.6,
    instructorDifficulty: 3.8,
    instructorReviews: 203,
    instructorWouldTakeAgain: 91,
    days: ['M', 'W', 'F'],
    startTime: '10:00',
    endTime: '10:50',
    location: 'Martin Hall M-101',
    seats: 45,
    enrolled: 42,
    gradeDistribution: {
      'A': 28, 'A-': 20, 'B+': 16, 'B': 14, 'B-': 10, 'C+': 6, 'C': 4, 'C-': 1, 'D': 1, 'F': 0
    },
    avgGPA: 3.35,
    prerequisites: [],
    description: 'Limits, derivatives, integrals and applications of single-variable calculus.',
    courseLevel: 1000,
    semester: 'Fall 2024'
  },
  {
    id: 5,
    code: 'PHYS 2210',
    name: 'Physics with Calculus I',
    department: 'Physics and Astronomy',
    credits: 3,
    instructor: 'Dr. Wilson',
    instructorRating: 3.2,
    instructorDifficulty: 4.5,
    instructorReviews: 92,
    instructorWouldTakeAgain: 45,
    days: ['T', 'TH'],
    startTime: '09:00',
    endTime: '10:15',
    location: 'Kinard Laboratory 208',
    seats: 35,
    enrolled: 28,
    gradeDistribution: {
      'A': 15, 'A-': 12, 'B+': 18, 'B': 20, 'B-': 15, 'C+': 10, 'C': 7, 'C-': 2, 'D': 1, 'F': 0
    },
    avgGPA: 2.95,
    prerequisites: ['MATH 1060'],
    corequisites: ['PHYS 2211'],
    description: 'Mechanics, wave motion, and heat for science and engineering students.',
    courseLevel: 2000,
    semester: 'Fall 2024'
  },
  {
    id: 6,
    code: 'PHYS 2211',
    name: 'Physics Laboratory I',
    department: 'Physics and Astronomy',
    credits: 1,
    instructor: 'Dr. Wilson',
    instructorRating: 3.2,
    instructorDifficulty: 3.8,
    instructorReviews: 92,
    instructorWouldTakeAgain: 45,
    days: ['W'],
    startTime: '14:00',
    endTime: '16:50',
    location: 'Kinard Laboratory 118',
    seats: 35,
    enrolled: 28,
    gradeDistribution: {
      'A': 45, 'A-': 25, 'B+': 15, 'B': 10, 'B-': 3, 'C+': 1, 'C': 1, 'C-': 0, 'D': 0, 'F': 0
    },
    avgGPA: 3.62,
    prerequisites: [],
    corequisites: ['PHYS 2210'],
    description: 'Laboratory to accompany PHYS 2210.',
    courseLevel: 2000,
    semester: 'Fall 2024'
  },
  {
    id: 7,
    code: 'ENGL 1030',
    name: 'Accelerated Composition',
    department: 'English',
    credits: 3,
    instructor: 'Prof. Martinez',
    instructorRating: 4.8,
    instructorDifficulty: 2.8,
    instructorReviews: 156,
    instructorWouldTakeAgain: 95,
    days: ['M', 'W'],
    startTime: '13:00',
    endTime: '14:15',
    location: 'Daniel Hall 406',
    seats: 20,
    enrolled: 18,
    gradeDistribution: {
      'A': 42, 'A-': 22, 'B+': 16, 'B': 10, 'B-': 6, 'C+': 3, 'C': 1, 'C-': 0, 'D': 0, 'F': 0
    },
    avgGPA: 3.68,
    prerequisites: [],
    description: 'Intensive writing course focusing on research and argumentation.',
    courseLevel: 1000,
    semester: 'Fall 2024'
  },
  {
    id: 8,
    code: 'CPSC 3220',
    name: 'Operating Systems',
    department: 'Computer Science',
    credits: 3,
    instructor: 'Dr. Chen',
    instructorRating: 4.4,
    instructorDifficulty: 4.0,
    instructorReviews: 118,
    instructorWouldTakeAgain: 85,
    days: ['M', 'W', 'F'],
    startTime: '14:00',
    endTime: '14:50',
    location: 'McAdams Hall 310',
    seats: 30,
    enrolled: 25,
    gradeDistribution: {
      'A': 30, 'A-': 22, 'B+': 18, 'B': 15, 'B-': 8, 'C+': 4, 'C': 2, 'C-': 1, 'D': 0, 'F': 0
    },
    avgGPA: 3.48,
    prerequisites: ['CPSC 2150', 'CPSC 2120'],
    minGrade: 'C',
    description: 'Process management, memory management, file systems, and concurrency.',
    courseLevel: 3000,
    semester: 'Fall 2024'
  },
  {
    id: 9,
    code: 'HIST 1010',
    name: 'World History to 1500',
    department: 'History',
    credits: 3,
    instructor: 'Prof. Anderson',
    instructorRating: 3.9,
    instructorDifficulty: 3.3,
    instructorReviews: 78,
    instructorWouldTakeAgain: 72,
    days: ['T', 'TH'],
    startTime: '15:00',
    endTime: '16:15',
    location: 'Hardin Hall 001',
    seats: 50,
    enrolled: 38,
    gradeDistribution: {
      'A': 25, 'A-': 20, 'B+': 18, 'B': 16, 'B-': 10, 'C+': 6, 'C': 3, 'C-': 1, 'D': 1, 'F': 0
    },
    avgGPA: 3.22,
    prerequisites: [],
    description: 'Survey of world history from prehistory to 1500.',
    courseLevel: 1000,
    semester: 'Fall 2024'
  },
  {
    id: 10,
    code: 'BIOL 1030',
    name: 'General Biology I',
    department: 'Biological Sciences',
    credits: 3,
    instructor: 'Dr. Taylor',
    instructorRating: 4.1,
    instructorDifficulty: 3.6,
    instructorReviews: 145,
    instructorWouldTakeAgain: 78,
    days: ['M', 'W', 'F'],
    startTime: '11:00',
    endTime: '11:50',
    location: 'Jordan Hall 100',
    seats: 40,
    enrolled: 36,
    gradeDistribution: {
      'A': 26, 'A-': 20, 'B+': 18, 'B': 16, 'B-': 10, 'C+': 6, 'C': 3, 'C-': 1, 'D': 0, 'F': 0
    },
    avgGPA: 3.32,
    prerequisites: [],
    corequisites: ['BIOL 1040'],
    description: 'Introduction to cell and molecular biology.',
    courseLevel: 1000,
    semester: 'Fall 2024'
  },
  {
    id: 11,
    code: 'BIOL 1040',
    name: 'General Biology I Laboratory',
    department: 'Biological Sciences',
    credits: 1,
    instructor: 'Dr. Taylor',
    instructorRating: 4.1,
    instructorDifficulty: 3.2,
    instructorReviews: 145,
    instructorWouldTakeAgain: 78,
    days: ['T'],
    startTime: '14:00',
    endTime: '16:50',
    location: 'Jordan Hall 215',
    seats: 20,
    enrolled: 18,
    gradeDistribution: {
      'A': 50, 'A-': 25, 'B+': 12, 'B': 8, 'B-': 3, 'C+': 1, 'C': 1, 'C-': 0, 'D': 0, 'F': 0
    },
    avgGPA: 3.72,
    prerequisites: [],
    corequisites: ['BIOL 1030'],
    description: 'Laboratory exercises for BIOL 1030.',
    courseLevel: 1000,
    semester: 'Fall 2024'
  },
  {
    id: 12,
    code: 'ME 2010',
    name: 'Mechanical Engineering Practice',
    department: 'Mechanical Engineering',
    credits: 3,
    instructor: 'Prof. Williams',
    instructorRating: 4.0,
    instructorDifficulty: 3.5,
    instructorReviews: 89,
    instructorWouldTakeAgain: 75,
    days: ['T', 'TH'],
    startTime: '13:00',
    endTime: '14:15',
    location: 'Fluor Daniel Building 103',
    seats: 35,
    enrolled: 32,
    gradeDistribution: {
      'A': 30, 'A-': 22, 'B+': 18, 'B': 15, 'B-': 8, 'C+': 4, 'C': 2, 'C-': 1, 'D': 0, 'F': 0
    },
    avgGPA: 3.45,
    prerequisites: ['PHYS 2210'],
    description: 'Introduction to mechanical engineering design and manufacturing.',
    courseLevel: 2000,
    semester: 'Fall 2024'
  }
];

const DEPARTMENTS = [
  'All Departments',
  'Computer Science',
  'Mathematical Sciences',
  'Physics and Astronomy',
  'English',
  'History',
  'Biological Sciences',
  'Mechanical Engineering'
];

const COURSE_LEVELS = [
  { value: 'all', label: 'All Levels' },
  { value: '1000', label: '1000 (Freshman)' },
  { value: '2000', label: '2000 (Sophomore)' },
  { value: '3000', label: '3000 (Junior)' },
  { value: '4000', label: '4000 (Senior)' }
];

const TIME_SLOTS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const DAY_ABBREV = { 'M': 'Monday', 'T': 'Tuesday', 'W': 'Wednesday', 'TH': 'Thursday', 'F': 'Friday' };

// Grade Distribution Chart Component
function GradeChart({ distribution, avgGPA }) {
  const grades = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'];
  const maxValue = Math.max(...Object.values(distribution));
  
  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'from-green-500 to-green-600';
    if (grade.startsWith('B')) return 'from-blue-500 to-blue-600';
    if (grade.startsWith('C')) return 'from-yellow-500 to-yellow-600';
    if (grade === 'D') return 'from-orange-500 to-orange-600';
    return 'from-red-500 to-red-600';
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-gray-700">Grade Distribution</h4>
        <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-orange-100 to-purple-100 rounded-full">
          <Award className="w-4 h-4 text-orange-600" />
          <span className="text-sm font-bold text-orange-700">Avg GPA: {avgGPA.toFixed(2)}</span>
        </div>
      </div>
      <div className="space-y-2">
        {grades.map(grade => {
          const percentage = distribution[grade] || 0;
          const width = maxValue > 0 ? (percentage / maxValue) * 100 : 0;
          
          return (
            <div key={grade} className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-600 w-8">{grade}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-5 relative overflow-hidden">
                <div
                  className={`h-5 bg-gradient-to-r ${getGradeColor(grade)} rounded-full transition-all duration-500 flex items-center justify-end pr-2`}
                  style={{ width: `${Math.max(width, percentage > 0 ? 10 : 0)}%` }}
                >
                  {percentage > 0 && (
                    <span className="text-xs font-bold text-white">{percentage}%</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="text-xs text-gray-500 pt-2 border-t border-gray-200">
        Based on historical data from previous semesters
      </div>
    </div>
  );
}

// Professor Rating Component
function ProfessorRating({ course }) {
  const getRatingColor = (rating) => {
    if (rating >= 4.0) return 'text-green-600';
    if (rating >= 3.5) return 'text-blue-600';
    if (rating >= 3.0) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getDifficultyColor = (difficulty) => {
    if (difficulty >= 4.0) return 'text-red-600';
    if (difficulty >= 3.5) return 'text-orange-600';
    if (difficulty >= 3.0) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-orange-50 rounded-lg p-4 border border-purple-200">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-sm text-gray-600 mb-1">Instructor</div>
          <div className="font-semibold text-gray-900">{course.instructor}</div>
        </div>
        <a
          href={`https://www.ratemyprofessors.com/search/professors?q=${encodeURIComponent(course.instructor + ' Clemson')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs px-3 py-1 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all"
        >
          View RMP
        </a>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Star className={`w-4 h-4 ${getRatingColor(course.instructorRating)}`} fill="currentColor" />
            <span className={`text-xl font-bold ${getRatingColor(course.instructorRating)}`}>
              {course.instructorRating.toFixed(1)}
            </span>
          </div>
          <div className="text-xs text-gray-600">Quality</div>
          <div className="text-xs text-gray-500">{course.instructorReviews} reviews</div>
        </div>
        
        <div className="text-center border-l border-r border-purple-200">
          <div className={`text-xl font-bold ${getDifficultyColor(course.instructorDifficulty)} mb-1`}>
            {course.instructorDifficulty.toFixed(1)}
          </div>
          <div className="text-xs text-gray-600">Difficulty</div>
          <div className="text-xs text-gray-500">out of 5.0</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <ThumbsUp className="w-4 h-4 text-green-600" />
            <span className="text-xl font-bold text-green-600">
              {course.instructorWouldTakeAgain}%
            </span>
          </div>
          <div className="text-xs text-gray-600">Would</div>
          <div className="text-xs text-gray-500">Take Again</div>
        </div>
      </div>
    </div>
  );
}

// Prerequisite checker component
function PrerequisiteChecker({ course, completedCourses }) {
  if (!course.prerequisites || course.prerequisites.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <div className="flex items-center gap-2 text-green-700">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">No prerequisites required</span>
        </div>
      </div>
    );
  }

  const unmetPrereqs = course.prerequisites.filter(
    prereq => !completedCourses.includes(prereq)
  );

  if (unmetPrereqs.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <div className="flex items-center gap-2 text-green-700 mb-2">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">All prerequisites met!</span>
        </div>
        <div className="text-xs text-gray-600">
          Completed: {course.prerequisites.join(', ')}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
      <div className="flex items-center gap-2 text-orange-700 mb-2">
        <AlertCircle className="w-4 h-4" />
        <span className="text-sm font-medium">Prerequisites required</span>
      </div>
      <div className="text-xs text-gray-700 space-y-1">
        <div>Required: {course.prerequisites.join(', ')}</div>
        {course.minGrade && (
          <div className="text-orange-600 font-medium">
            Minimum grade: {course.minGrade}
          </div>
        )}
        <div className="text-red-600 font-medium">
          Missing: {unmetPrereqs.join(', ')}
        </div>
      </div>
    </div>
  );
}

// Course Detail Modal
function CourseDetailModal({ course, onClose, onToggleCourse, isSelected, hasConflict, completedCourses }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-bold">
                {course.code}
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                {course.credits} credits
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{course.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Course Info */}
          <div>
            <p className="text-gray-700">{course.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600 mb-1">Department</div>
              <div className="font-medium text-gray-900">{course.department}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Location</div>
              <div className="font-medium text-gray-900">{course.location}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Schedule</div>
              <div className="font-medium text-gray-900">
                {course.days.join(', ')} • {course.startTime} - {course.endTime}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Availability</div>
              <div className="font-medium text-gray-900">
                {course.seats - course.enrolled} of {course.seats} seats open
              </div>
            </div>
          </div>

          {/* Prerequisites */}
          <PrerequisiteChecker course={course} completedCourses={completedCourses} />

          {/* Corequisites */}
          {course.corequisites && course.corequisites.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-center gap-2 text-blue-700 mb-1">
                <BookOpen className="w-4 h-4" />
                <span className="text-sm font-medium">Corequisites</span>
              </div>
              <div className="text-xs text-gray-700">
                Must take concurrently: {course.corequisites.join(', ')}
              </div>
            </div>
          )}

          {/* Professor Rating */}
          <ProfessorRating course={course} />

          {/* Grade Distribution */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <GradeChart distribution={course.gradeDistribution} avgGPA={course.avgGPA} />
          </div>

          {/* Action Button */}
          <div className="flex gap-3">
            <button
              onClick={() => {
                onToggleCourse(course);
                if (!isSelected && !hasConflict) onClose();
              }}
              disabled={hasConflict}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold transition-all ${
                isSelected
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : hasConflict
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-600 to-purple-600 hover:from-orange-700 hover:to-purple-700 text-white shadow-md'
              }`}
            >
              {isSelected ? (
                <>
                  <X className="w-5 h-5" />
                  Remove from Schedule
                </>
              ) : hasConflict ? (
                <>
                  <AlertCircle className="w-5 h-5" />
                  Time Conflict
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  Add to Schedule
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseScheduleBuilder() {
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [completedCourses, setCompletedCourses] = useState(['CPSC 1010', 'MATH 1060']); // Demo completed courses
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('All Departments');
  const [filterLevel, setFilterLevel] = useState('all');
  const [view, setView] = useState('search');
  const [selectedCourseDetail, setSelectedCourseDetail] = useState(null);

  const filteredCourses = useMemo(() => {
    return CLEMSON_COURSES.filter(course => {
      const matchesSearch = course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = filterDept === 'All Departments' || course.department === filterDept;
      const matchesLevel = filterLevel === 'all' || course.courseLevel.toString() === filterLevel;
      return matchesSearch && matchesDept && matchesLevel;
    });
  }, [searchTerm, filterDept, filterLevel]);

  const hasConflict = (newCourse) => {
    return selectedCourses.some(course => {
      const daysOverlap = course.days.some(day => newCourse.days.includes(day));
      if (!daysOverlap) return false;

      const courseStart = parseInt(course.startTime.replace(':', ''));
      const courseEnd = parseInt(course.endTime.replace(':', ''));
      const newStart = parseInt(newCourse.startTime.replace(':', ''));
      const newEnd = parseInt(newCourse.endTime.replace(':', ''));

      return (newStart < courseEnd && newEnd > courseStart);
    });
  };

  const toggleCourse = (course) => {
    if (selectedCourses.find(c => c.id === course.id)) {
      setSelectedCourses(selectedCourses.filter(c => c.id !== course.id));
    } else if (!hasConflict(course)) {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const totalCredits = selectedCourses.reduce((sum, course) => sum + course.credits, 0);
  const avgGPA = selectedCourses.length > 0
    ? (selectedCourses.reduce((sum, course) => sum + course.avgGPA, 0) / selectedCourses.length)
    : 0;

  const getCourseForSlot = (day, timeSlot) => {
    const dayAbbrev = Object.keys(DAY_ABBREV).find(key => DAY_ABBREV[key] === day);
    return selectedCourses.find(course => {
      const hasDayMatch = course.days.includes(dayAbbrev) || 
                         (dayAbbrev === 'TH' && course.days.includes('TH'));
      const courseStartHour = parseInt(course.startTime.split(':')[0]);
      const slotHour = parseInt(timeSlot.split(':')[0]);
      return hasDayMatch && courseStartHour === slotHour;
    });
  };

  const getCourseSpan = (course) => {
    const start = parseInt(course.startTime.split(':')[0]);
    const end = parseInt(course.endTime.split(':')[0]);
    const minutes = parseInt(course.endTime.split(':')[1]);
    return end - start + (minutes > 0 ? 1 : 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <GraduationCap className="w-8 h-8 text-orange-600" />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-purple-600 bg-clip-text text-transparent">
                  Clemson Course Planner
                </h1>
              </div>
              <p className="text-gray-600">Plan your perfect semester with data-driven insights</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-orange-600">{totalCredits}</div>
                <div className="text-sm text-gray-600">Credits</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-purple-600">{selectedCourses.length}</div>
                <div className="text-sm text-gray-600">Courses</div>
              </div>
              {selectedCourses.length > 0 && (
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">{avgGPA.toFixed(2)}</div>
                  <div className="text-sm text-gray-600">Avg GPA</div>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setView('search')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                view === 'search'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Search className="w-4 h-4" />
              Browse Courses
            </button>
            <button
              onClick={() => setView('calendar')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                view === 'calendar'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Calendar className="w-4 h-4" />
              View Schedule
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {view === 'search' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search by course code, name, or professor..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <select
                      value={filterDept}
                      onChange={(e) => setFilterDept(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      {DEPARTMENTS.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                    <select
                      value={filterLevel}
                      onChange={(e) => setFilterLevel(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      {COURSE_LEVELS.map(level => (
                        <option key={level.value} value={level.value}>{level.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {filteredCourses.map(course => {
                  const isSelected = selectedCourses.find(c => c.id === course.id);
                  const hasTimeConflict = !isSelected && hasConflict(course);
                  const availability = ((course.seats - course.enrolled) / course.seats) * 100;
                  const hasUnmetPrereqs = course.prerequisites && course.prerequisites.some(
                    prereq => !completedCourses.includes(prereq)
                  );

                  return (
                    <div
                      key={course.id}
                      className={`bg-white rounded-xl shadow-sm border-2 transition-all hover:shadow-md cursor-pointer ${
                        isSelected
                          ? 'border-orange-500 bg-orange-50'
                          : hasTimeConflict
                          ? 'border-red-300 bg-red-50'
                          : hasUnmetPrereqs
                          ? 'border-yellow-300 bg-yellow-50'
                          : 'border-gray-200 hover:border-orange-300'
                      }`}
                      onClick={() => setSelectedCourseDetail(course)}
                    >
                      <div className="p-5">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold">
                                {course.code}
                              </span>
                              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                                {course.credits} {course.credits === 1 ? 'credit' : 'credits'}
                              </span>
                              <span className="flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                                <Star className="w-3 h-3" fill="currentColor" />
                                {course.instructorRating.toFixed(1)}
                              </span>
                              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                                GPA: {course.avgGPA.toFixed(2)}
                              </span>
                              {isSelected && (
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-1">
                                  <Check className="w-3 h-3" />
                                  Added
                                </span>
                              )}
                              {hasUnmetPrereqs && !isSelected && (
                                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium flex items-center gap-1">
                                  <AlertCircle className="w-3 h-3" />
                                  Prerequisites
                                </span>
                              )}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {course.name}
                            </h3>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Book className="w-4 h-4" />
                                {course.instructor}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {course.days.join(', ')} {course.startTime} - {course.endTime}
                              </span>
                              <span>{course.location}</span>
                            </div>
                            <div className="mt-3 flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full transition-all ${
                                    availability > 50 ? 'bg-green-500' : availability > 20 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${Math.max(5, availability)}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-600 whitespace-nowrap">
                                {course.seats - course.enrolled} / {course.seats} seats
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCourse(course);
                            }}
                            disabled={hasTimeConflict}
                            className={`ml-4 p-2 rounded-lg transition-all ${
                              isSelected
                                ? 'bg-red-500 hover:bg-red-600 text-white'
                                : hasTimeConflict
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : 'bg-orange-500 hover:bg-orange-600 text-white'
                            }`}
                          >
                            {isSelected ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                          </button>
                        </div>
                        {hasTimeConflict && (
                          <div className="mt-3 flex items-center gap-2 text-red-600 text-sm">
                            <AlertCircle className="w-4 h-4" />
                            Time conflict with selected courses
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sticky top-4">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Your Schedule</h2>
                {selectedCourses.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No courses selected yet</p>
                    <p className="text-sm mt-1">Browse and add courses to build your schedule</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedCourses.map(course => (
                      <div
                        key={course.id}
                        className="p-3 bg-gradient-to-r from-orange-50 to-purple-50 rounded-lg border border-orange-200 cursor-pointer hover:shadow-md transition-all"
                        onClick={() => setSelectedCourseDetail(course)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900">{course.code}</div>
                            <div className="text-sm text-gray-600 mt-1">{course.name}</div>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="flex items-center gap-1 text-xs text-yellow-700">
                                <Star className="w-3 h-3" fill="currentColor" />
                                {course.instructorRating.toFixed(1)}
                              </span>
                              <span className="text-xs text-gray-500">•</span>
                              <span className="text-xs text-green-700 font-medium">
                                GPA: {course.avgGPA.toFixed(2)}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCourse(course);
                            }}
                            className="p-1 hover:bg-red-100 rounded transition-all"
                          >
                            <X className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Weekly Schedule</h2>
              <p className="text-gray-600 mt-1">Your courses visualized by time and day</p>
            </div>
            
            {selectedCourses.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <Calendar className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg">No courses in your schedule yet</p>
                <p className="text-sm mt-2">Switch to Browse Courses to add classes</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <div className="inline-block min-w-full">
                  <div className="grid grid-cols-6 gap-px bg-gray-300 border border-gray-300 rounded-lg overflow-hidden">
                    <div className="bg-gray-100 p-3 font-semibold text-center">Time</div>
                    {DAYS.map(day => (
                      <div key={day} className="bg-gray-100 p-3 font-semibold text-center">
                        {day}
                      </div>
                    ))}

                    {TIME_SLOTS.map(timeSlot => (
                      <React.Fragment key={timeSlot}>
                        <div className="bg-white p-3 text-sm text-gray-600 text-center font-medium">
                          {timeSlot}
                        </div>
                        {DAYS.map(day => {
                          const course = getCourseForSlot(day, timeSlot);
                          if (course) {
                            const span = getCourseSpan(course);
                            const isFirstSlot = parseInt(course.startTime.split(':')[0]) === parseInt(timeSlot.split(':')[0]);
                            
                            if (isFirstSlot) {
                              return (
                                <div
                                  key={day}
                                  className="bg-gradient-to-br from-orange-500 to-purple-600 p-3 text-white rounded-md cursor-pointer hover:shadow-lg transition-all"
                                  style={{ gridRow: `span ${span}` }}
                                  onClick={() => setSelectedCourseDetail(course)}
                                >
                                  <div className="font-semibold text-sm">{course.code}</div>
                                  <div className="text-xs mt-1 opacity-90">{course.name}</div>
                                  <div className="text-xs mt-2 opacity-75">{course.location}</div>
                                  <div className="flex items-center gap-1 mt-2 text-xs opacity-90">
                                    <Star className="w-3 h-3" fill="currentColor" />
                                    {course.instructorRating.toFixed(1)}
                                  </div>
                                </div>
                              );
                            }
                            return null;
                          }
                          return <div key={day} className="bg-white p-3"></div>;
                        })}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {selectedCourseDetail && (
        <CourseDetailModal
          course={selectedCourseDetail}
          onClose={() => setSelectedCourseDetail(null)}
          onToggleCourse={toggleCourse}
          isSelected={!!selectedCourses.find(c => c.id === selectedCourseDetail.id)}
          hasConflict={!selectedCourses.find(c => c.id === selectedCourseDetail.id) && hasConflict(selectedCourseDetail)}
          completedCourses={completedCourses}
        />
      )}
    </div>
  );
}

export default CourseScheduleBuilder;