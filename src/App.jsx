import React, { useState, useMemo } from 'react';
import { Plus, Trash2, Printer, BookOpen, GraduationCap, Sparkles, Loader2, BrainCircuit } from 'lucide-react';
import Groq from 'groq-sdk';

const GRADE_POINTS = {
  'A+': 4.00,
  'A': 3.75,
  'A-': 3.50,
  'B+': 3.25,
  'B': 3.00,
  'B-': 2.75,
  'C+': 2.50,
  'C': 2.25,
  'D': 2.00,
  'F': 0.00
};

const initialData = [
  {
    id: 'sem-1',
    title: 'First Year First Semester',
    courses: [
      { id: '1-1', code: 'ICT-101', title: 'Mathematics-I', credit: 3.00, grade: '' },
      { id: '1-2', code: 'ICT-103', title: 'ICT Fundamental', credit: 3.00, grade: '' },
      { id: '1-3', code: 'ICT-105', title: 'Computer Programming with C', credit: 3.00, grade: '' },
      { id: '1-4', code: 'ICT-107', title: 'Bangladesh Studies', credit: 2.00, grade: '' },
      { id: '1-5', code: 'ICT-109', title: 'Basic Electrical Circuits', credit: 3.00, grade: '' },
      { id: '1-6', code: 'ICT-111', title: 'Physics', credit: 2.00, grade: '' },
      { id: '1-7', code: 'ICT-106', title: 'Computer Programming with C Lab', credit: 1.00, grade: '' },
      { id: '1-8', code: 'ICT-110', title: 'Basic Electrical Circuits Lab', credit: 1.00, grade: '' },
    ]
  },
  {
    id: 'sem-2',
    title: 'First Year Second Semester',
    courses: [
      { id: '2-1', code: 'ICT-201', title: 'Mathematics-II', credit: 3.00, grade: '' },
      { id: '2-2', code: 'ICT-203', title: 'Statistics', credit: 2.00, grade: '' },
      { id: '2-3', code: 'ICT-205', title: 'Electronic Circuits-I', credit: 3.00, grade: '' },
      { id: '2-4', code: 'ICT-207', title: 'Discrete Mathematics', credit: 3.00, grade: '' },
      { id: '2-5', code: 'ICT-209', title: 'Data Structure', credit: 3.00, grade: '' },
      { id: '2-6', code: 'ICT-206', title: 'Electronics Circuits-I Lab', credit: 1.00, grade: '' },
      { id: '2-7', code: 'ICT-210', title: 'Data Structure Lab', credit: 1.00, grade: '' },
      { id: '2-8', code: 'ICT-200', title: 'Viva-voce', credit: 2.00, grade: '' },
    ]
  },
  {
    id: 'sem-3',
    title: 'Second Year First Semester',
    courses: [
      { id: '3-1', code: 'ICT-301', title: 'Mathematics-III', credit: 3.00, grade: '' },
      { id: '3-2', code: 'ICT-303', title: 'Object Oriented Programming with C++', credit: 3.00, grade: '' },
      { id: '3-3', code: 'ICT-305', title: 'Electronic Circuits-II', credit: 3.00, grade: '' },
      { id: '3-4', code: 'ICT-307', title: 'Algorithm Design and Analysis', credit: 3.00, grade: '' },
      { id: '3-5', code: 'ICT-309', title: 'Numerical Analysis with MATLAB', credit: 3.00, grade: '' },
      { id: '3-6', code: 'ICT-311', title: 'Financial and Managerial Accounting', credit: 2.00, grade: '' },
      { id: '3-7', code: 'ICT-304', title: 'Object Oriented Programming with C++ Lab', credit: 1.00, grade: '' },
      { id: '3-8', code: 'ICT-306', title: 'Electronic Circuits-II Lab', credit: 1.00, grade: '' },
      { id: '3-9', code: 'ICT-308', title: 'Algorithm Design and Analysis Lab', credit: 1.00, grade: '' },
      { id: '3-10', code: 'ICT-310', title: 'Numerical Analysis with MATLAB Lab', credit: 1.00, grade: '' },
    ]
  },
  {
    id: 'sem-4',
    title: 'Second Year Second Semester',
    courses: [
      { id: '4-1', code: 'ICT-401', title: 'Mathematics- IV', credit: 3.00, grade: '' },
      { id: '4-2', code: 'ICT-403', title: 'Electromagnetic Theory and Antenna', credit: 3.00, grade: '' },
      { id: '4-3', code: 'ICT-405', title: 'Digital Logic Design', credit: 3.00, grade: '' },
      { id: '4-4', code: 'ICT-407', title: 'Database Management Systems', credit: 3.00, grade: '' },
      { id: '4-5', code: 'ICT-409', title: 'Computer Organization and Architecture', credit: 3.00, grade: '' },
      { id: '4-6', code: 'ICT-411', title: 'Analog Communication', credit: 3.00, grade: '' },
      { id: '4-7', code: 'ICT-406', title: 'Digital Logic Design Lab', credit: 1.00, grade: '' },
      { id: '4-8', code: 'ICT-408', title: 'Database Management Systems Lab', credit: 1.00, grade: '' },
      { id: '4-9', code: 'ICT-412', title: 'Analog Communication Lab', credit: 1.00, grade: '' },
      { id: '4-10', code: 'ICT-400', title: 'Viva-voce', credit: 2.00, grade: '' },
    ]
  },
  {
    id: 'sem-5',
    title: 'Third Year First Semester',
    courses: [
      { id: '5-1', code: 'ICT-501', title: 'Data Communication and Computer Networks', credit: 3.00, grade: '' },
      { id: '5-2', code: 'ICT-503', title: 'Software Engineering', credit: 3.00, grade: '' },
      { id: '5-3', code: 'ICT-505', title: 'Microprocessor and Microcontroller', credit: 3.00, grade: '' },
      { id: '5-4', code: 'ICT-507', title: 'Operating System', credit: 3.00, grade: '' },
      { id: '5-5', code: 'ICT-509', title: 'Object Oriented Programming with Java', credit: 3.00, grade: '' },
      { id: '5-6', code: 'ICT-502', title: 'Data Communication and Computer Networks Lab', credit: 1.00, grade: '' },
      { id: '5-7', code: 'ICT-504', title: 'Software Engineering Lab', credit: 1.00, grade: '' },
      { id: '5-8', code: 'ICT-506', title: 'Microprocessor and Microcontroller Lab', credit: 1.00, grade: '' },
      { id: '5-9', code: 'ICT-508', title: 'Operating System Lab', credit: 1.00, grade: '' },
      { id: '5-10', code: 'ICT-510', title: 'Object Oriented Programming with Java Lab', credit: 1.00, grade: '' },
    ]
  },
  {
    id: 'sem-6',
    title: 'Third Year Second Semester',
    courses: [
      { id: '6-1', code: 'ICT-601', title: 'Digital Signal Processing', credit: 3.00, grade: '' },
      { id: '6-2', code: 'ICT-603', title: 'Digital Communication', credit: 3.00, grade: '' },
      { id: '6-3', code: 'ICT-605', title: 'Mobile Application and Game Development', credit: 3.00, grade: '' },
      { id: '6-4', code: 'ICT-607', title: 'Information Theory and Coding', credit: 3.00, grade: '' },
      { id: '6-5', code: 'ICT-609', title: 'Telecommunication Engineering', credit: 3.00, grade: '' },
      { id: '6-6', code: 'ICT-602', title: 'Digital Signal Processing Lab', credit: 1.00, grade: '' },
      { id: '6-7', code: 'ICT-604', title: 'Digital Communication Lab', credit: 1.00, grade: '' },
      { id: '6-8', code: 'ICT-606', title: 'Mobile Application and Game Development Lab', credit: 1.00, grade: '' },
      { id: '6-9', code: 'ICT-600', title: 'Viva-voce', credit: 2.00, grade: '' },
    ]
  },
  {
    id: 'sem-7',
    title: 'Fourth Year First Semester',
    courses: [
      { id: '7-1', code: 'ICT-701', title: 'Wireless and Mobile Communication', credit: 3.00, grade: '' },
      { id: '7-2', code: 'ICT-703', title: 'Microwave Engineering', credit: 3.00, grade: '' },
      { id: '7-3', code: 'ICT-705', title: 'Optical Fiber Communication', credit: 3.00, grade: '' },
      { id: '7-4', code: 'ICT-707', title: 'Web Technologies and Programming', credit: 3.00, grade: '' },
      { id: '7-5', code: 'ICT-709', title: 'Image Processing', credit: 3.00, grade: '' },
      { id: '7-6', code: 'ICT-702', title: 'Wireless and Mobile Communication Lab', credit: 1.00, grade: '' },
      { id: '7-7', code: 'ICT-704', title: 'Microwave Engineering Lab', credit: 1.00, grade: '' },
      { id: '7-8', code: 'ICT-706', title: 'Optical Fiber Communication Lab', credit: 1.00, grade: '' },
      { id: '7-9', code: 'ICT-708', title: 'Web Technologies and Programming Lab', credit: 1.00, grade: '' },
      { id: '7-10', code: 'ICT-710', title: 'Image Processing Lab', credit: 1.00, grade: '' },
      { id: '7-11', code: 'ICT-809', title: 'Research Project', credit: 0.00, grade: '' },
    ]
  },
  {
    id: 'sem-8',
    title: 'Fourth Year Second Semester',
    courses: [
      { id: '8-1', code: 'ICT-801', title: 'E-commerce and E-governance', credit: 3.00, grade: '' },
      { id: '8-2', code: 'ICT-803', title: 'Artificial Intelligence and Expert System', credit: 3.00, grade: '' },
      { id: '8-3', code: 'ICT-805', title: 'Network Security and Cyber Law', credit: 3.00, grade: '' },
      { id: '8-4', code: 'ICT-807', title: 'Satellite Communication and Radar', credit: 3.00, grade: '' },
      { id: '8-5', code: 'ICT-804', title: 'Artificial Intelligence and Expert System Lab', credit: 1.00, grade: '' },
      { id: '8-6', code: 'ICT-806', title: 'Network Security and Cyber Law Lab', credit: 1.00, grade: '' },
      { id: '8-7', code: 'ICT-809', title: 'Research Project', credit: 4.00, grade: '' },
      { id: '8-8', code: 'ICT-800', title: 'Viva-voce', credit: 2.00, grade: '' },
    ]
  }
];

export default function App() {
  // States
  const [semesters, setSemesters] = useState(initialData);
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  
  // AI States
  const [aiFeedback, setAiFeedback] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiError, setAiError] = useState('');

  // Course Update Logic
  const updateCourse = (semId, courseId, field, value) => {
    setSemesters(prev => prev.map(sem => {
      if (sem.id === semId) {
        return {
          ...sem,
          courses: sem.courses.map(course => 
            course.id === courseId ? { ...course, [field]: field === 'credit' ? (parseFloat(value) || 0) : value } : course
          )
        };
      }
      return sem;
    }));
  };

  const addCourse = (semId) => {
    setSemesters(prev => prev.map(sem => {
      if (sem.id === semId) {
        return {
          ...sem,
          courses: [...sem.courses, { id: Date.now().toString(), code: '', title: '', credit: 3, grade: '' }]
        };
      }
      return sem;
    }));
  };

  const removeCourse = (semId, courseId) => {
    setSemesters(prev => prev.map(sem => {
      if (sem.id === semId) {
        return { ...sem, courses: sem.courses.filter(c => c.id !== courseId) };
      }
      return sem;
    }));
  };

  const addSemester = () => {
    const newSem = {
      id: Date.now().toString(),
      title: `New Semester ${semesters.length + 1}`,
      courses: [{ id: Date.now().toString() + '-c', code: '', title: '', credit: 3, grade: '' }]
    };
    setSemesters([...semesters, newSem]);
  };

  const removeSemester = (semId) => {
    setSemesters(semesters.filter(sem => sem.id !== semId));
  };

  const updateSemesterTitle = (semId, title) => {
    setSemesters(prev => prev.map(sem => sem.id === semId ? { ...sem, title } : sem));
  };

  // Calculations
  const calculateSGPA = (courses) => {
    let totalCredit = 0;
    let earnedPoints = 0;
    
    courses.forEach(course => {
      if (course.grade && GRADE_POINTS[course.grade] !== undefined) {
        totalCredit += course.credit;
        earnedPoints += course.credit * GRADE_POINTS[course.grade];
      }
    });

    return totalCredit > 0 ? (earnedPoints / totalCredit).toFixed(2) : '0.00';
  };

  const calculateTotalCredit = (courses) => {
    return courses.reduce((acc, course) => {
       if (course.grade && GRADE_POINTS[course.grade] !== undefined) {
         return acc + course.credit;
       }
       return acc;
    }, 0);
  };

  const getOverallGrade = (cgpa) => {
    if (cgpa >= 4.00) return 'A+';
    if (cgpa >= 3.75) return 'A';
    if (cgpa >= 3.50) return 'A-';
    if (cgpa >= 3.25) return 'B+';
    if (cgpa >= 3.00) return 'B';
    if (cgpa >= 2.75) return 'B-';
    if (cgpa >= 2.50) return 'C+';
    if (cgpa >= 2.25) return 'C';
    if (cgpa >= 2.00) return 'D';
    if (cgpa > 0) return 'F';
    return '--';
  };

  const { overallCGPA, totalEarnedCredits, overallGrade } = useMemo(() => {
    let totalCredit = 0;
    let totalPoints = 0;

    semesters.forEach(sem => {
      sem.courses.forEach(course => {
        if (course.grade && GRADE_POINTS[course.grade] !== undefined) {
          totalCredit += course.credit;
          totalPoints += course.credit * GRADE_POINTS[course.grade];
        }
      });
    });

    const calculatedCGPA = totalCredit > 0 ? (totalPoints / totalCredit).toFixed(2) : '0.00';

    return {
      overallCGPA: calculatedCGPA,
      totalEarnedCredits: totalCredit,
      overallGrade: getOverallGrade(parseFloat(calculatedCGPA))
    };
  }, [semesters]);

  // Groq AI Integration
  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    setAiError('');
    setAiFeedback('');
    
    try {
      // শুধু মাত্র সেই কোর্সগুলো নিবে যেগুলোতে গ্রেড বসানো হয়েছে
      const validCourses = semesters.flatMap(sem => sem.courses).filter(c => c.grade && GRADE_POINTS[c.grade] !== undefined);
      
      if (validCourses.length === 0) {
        setAiError("Please input at least one grade to get AI feedback.");
        setIsAnalyzing(false);
        return;
      }
      
      const courseData = validCourses.map(c => `${c.title} (${c.code}): ${c.grade}`).join(', ');
      
      const groq = new Groq({
        apiKey: import.meta.env.VITE_GROQ_API_KEY,
        dangerouslyAllowBrowser: true // ফ্রন্টএন্ড থেকে API কল করার জন্য এটি প্রয়োজন
      });

      const prompt = `You are an expert academic advisor for university students studying Information and Communication Technology (ICT). 
      A student named ${studentName || 'this student'} has a current CGPA of ${overallCGPA}. 
      Their course grades so far are: ${courseData}. 
      
      Provide a concise, encouraging 2-paragraph analysis of their academic performance. 
      1. Highlight their strengths based on their top grades.
      2. Suggest areas for improvement if any, and suggest 1 specific potential career path in the tech industry that aligns with their best subjects.
      Keep the tone friendly, professional, and inspiring.`;

      const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama3-8b-8192', // আপনি চাইলে llama-3.1-70b-versatile মডেলও দিতে পারেন
      });

      if (chatCompletion.choices && chatCompletion.choices[0]?.message?.content) {
        setAiFeedback(chatCompletion.choices[0].message.content);
      } else {
        setAiError("Could not generate feedback at this time.");
      }
    } catch (err) {
      console.error(err);
      setAiError("An error occurred while fetching AI feedback. Please make sure your Groq API Key is set in the .env file.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans print:bg-white print:text-black">
      
      {/* Navbar / Header */}
      <header className="bg-indigo-600 text-white p-6 shadow-md print:bg-transparent print:text-black print:shadow-none print:p-0 print:mb-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <GraduationCap size={32} className="print:text-black" />
            <h1 className="text-2xl font-bold">Academic Result Dashboard</h1>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-50 transition print:hidden"
          >
            <Printer size={20} />
            Print to PDF
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-6 space-y-8">
        
        {/* Student Info Section */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 print:border-none print:shadow-none print:p-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-500 mb-1">Student Name</label>
              <input 
                type="text" 
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your name"
                className="w-full border-slate-300 rounded-md p-2 border focus:ring-2 focus:ring-indigo-500 outline-none print:border-none print:p-0 print:font-bold print:text-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-500 mb-1">Student ID / Roll</label>
              <input 
                type="text" 
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="Enter your ID"
                className="w-full border-slate-300 rounded-md p-2 border focus:ring-2 focus:ring-indigo-500 outline-none print:border-none print:p-0 print:text-lg"
              />
            </div>
          </div>
        </section>

        {/* CGPA Summary Card */}
        <section className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg flex flex-col md:flex-row justify-between items-center print:bg-none print:text-black print:border-2 print:border-slate-800 print:shadow-none gap-4">
          <div className="flex-1 text-center md:text-left">
            <p className="text-indigo-100 print:text-slate-600 mb-1">Overall CGPA</p>
            <h2 className="text-5xl font-extrabold">{overallCGPA}</h2>
          </div>
          <div className="flex-1 text-center border-y md:border-y-0 md:border-x border-indigo-400 py-4 md:py-0 print:border-slate-300">
             <p className="text-indigo-100 print:text-slate-600 mb-1">Overall Grade</p>
             <h2 className="text-5xl font-extrabold">{overallGrade}</h2>
          </div>
          <div className="flex-1 text-center md:text-right">
            <p className="text-indigo-100 print:text-slate-600 mb-1">Total Earned Credits</p>
            <h3 className="text-4xl font-bold">{totalEarnedCredits}</h3>
          </div>
        </section>

        {/* AI Advisor Section */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 print:hidden">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                <BrainCircuit size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">AI Academic Advisor</h3>
                <p className="text-sm text-slate-500">Get personalized feedback based on your academic performance (Powered by Groq).</p>
              </div>
            </div>
            <button
              onClick={handleAIAnalysis}
              disabled={isAnalyzing}
              className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-slate-800 transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
              {isAnalyzing ? 'Analyzing...' : 'Analyze Results'}
            </button>
          </div>
          
          {aiError && (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
              {aiError}
            </div>
          )}
          
          {aiFeedback && (
            <div className="mt-4 p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 text-slate-700 leading-relaxed text-sm md:text-base whitespace-pre-wrap">
              {aiFeedback}
            </div>
          )}
        </section>

        {/* Semesters List */}
        <div className="space-y-8">
          {semesters.map((sem, index) => {
            const sgpa = calculateSGPA(sem.courses);
            const semCredits = calculateTotalCredit(sem.courses);

            return (
              <div key={sem.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden print:shadow-none print:border-b print:rounded-none break-inside-avoid">
                
                {/* Semester Header */}
                <div className="bg-slate-100 p-4 border-b border-slate-200 flex justify-between items-center flex-wrap gap-2 print:bg-white print:border-slate-800 print:px-0">
                  <input
                    value={sem.title}
                    onChange={(e) => updateSemesterTitle(sem.id, e.target.value)}
                    className="font-bold text-lg bg-transparent border-none outline-none focus:ring-2 focus:ring-indigo-500 rounded px-2 print:p-0 flex-grow"
                  />
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-medium text-slate-700 bg-white px-3 py-1 rounded shadow-sm print:shadow-none print:p-0">
                      SGPA: <span className="text-indigo-600 font-bold">{sgpa}</span> | Earned Credit: {semCredits}
                    </div>
                    <button 
                      onClick={() => removeSemester(sem.id)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded-full transition print:hidden"
                      title="Remove Semester"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Courses Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 text-sm print:bg-slate-100">
                        <th className="p-3 border-b border-slate-200 font-semibold w-32">Course Code</th>
                        <th className="p-3 border-b border-slate-200 font-semibold">Course Title</th>
                        <th className="p-3 border-b border-slate-200 font-semibold w-24">Credit</th>
                        <th className="p-3 border-b border-slate-200 font-semibold w-32">Grade</th>
                        <th className="p-3 border-b border-slate-200 w-12 print:hidden"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {sem.courses.map((course) => (
                        <tr key={course.id} className="hover:bg-slate-50 print:hover:bg-white">
                          <td className="p-2 border-b border-slate-100">
                            <input
                              type="text"
                              value={course.code}
                              placeholder="Code"
                              onChange={(e) => updateCourse(sem.id, course.id, 'code', e.target.value)}
                              className="w-full bg-transparent border border-transparent focus:border-slate-300 rounded p-1 outline-none print:border-none print:p-0"
                            />
                          </td>
                          <td className="p-2 border-b border-slate-100">
                            <input
                              type="text"
                              value={course.title}
                              placeholder="Course Title"
                              onChange={(e) => updateCourse(sem.id, course.id, 'title', e.target.value)}
                              className="w-full bg-transparent border border-transparent focus:border-slate-300 rounded p-1 outline-none print:border-none print:p-0"
                            />
                          </td>
                          <td className="p-2 border-b border-slate-100">
                            <input
                              type="number"
                              step="0.5"
                              value={course.credit}
                              onChange={(e) => updateCourse(sem.id, course.id, 'credit', e.target.value)}
                              className="w-full bg-transparent border border-transparent focus:border-slate-300 rounded p-1 outline-none text-center print:border-none print:text-left print:p-0"
                            />
                          </td>
                          <td className="p-2 border-b border-slate-100">
                            <select
                              value={course.grade}
                              onChange={(e) => updateCourse(sem.id, course.id, 'grade', e.target.value)}
                              className="w-full border-slate-300 rounded p-1.5 border outline-none focus:ring-2 focus:ring-indigo-500 bg-white print:border-none print:appearance-none print:bg-transparent print:font-bold print:p-0"
                            >
                              <option value="">--</option>
                              {Object.keys(GRADE_POINTS).map(grade => (
                                <option key={grade} value={grade}>{grade}</option>
                              ))}
                            </select>
                          </td>
                          <td className="p-2 border-b border-slate-100 text-center print:hidden">
                            <button
                              onClick={() => removeCourse(sem.id, course.id)}
                              className="text-slate-400 hover:text-red-500 transition"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Add Course Button */}
                <div className="p-3 bg-slate-50 border-t border-slate-100 print:hidden">
                  <button 
                    onClick={() => addCourse(sem.id)}
                    className="flex items-center gap-1 text-sm text-indigo-600 font-medium hover:text-indigo-800 transition"
                  >
                    <Plus size={16} /> Add Course
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Semester Button */}
        <div className="pt-4 pb-12 text-center print:hidden">
          <button 
            onClick={addSemester}
            className="inline-flex items-center gap-2 bg-slate-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition shadow-sm"
          >
            <BookOpen size={20} />
            Add New Semester
          </button>
        </div>

      </main>

      {/* Footer for print only */}
      <footer className="hidden print:block text-center mt-12 pt-4 border-t border-slate-300 text-sm text-slate-500">
        Generated by Academic Result Dashboard
      </footer>
    </div>
  );
}