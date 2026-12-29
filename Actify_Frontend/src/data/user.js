import dummyProfileImage from '../assets/dummy-profile.jpg';

export const initialProfile = {
  photo: dummyProfileImage,
  personal: {
    firstName: 'Sanket', lastName: 'Patil', email: 'sanket.patil@example.com', phone: '+91 98765 43210',
    address: 'Near Market Yard, Akluj', city: 'Akluj', pinCode: '413101', country: 'India', dateOfBirth: '14 August 2003'
  },
  education: [
    { id: 1, course: 'B.E. Electrical Engineering', institute: 'S. P. Patil College of Engineering', year: '2022 – 2026', score: '8.6 CGPA' },
    { id: 2, course: 'Higher Secondary Certificate', institute: 'New English School & Junior College', year: '2020 – 2022', score: '82%' }
  ],
  experience: [
    { id: 1, role: 'Web Development Intern', company: 'BrightPath Technologies', duration: 'Jan 2026 – Apr 2026', description: 'Worked on responsive web pages and reusable UI components.' }
  ],
  other: { skills: 'Java, React, HTML, CSS, JavaScript, MySQL', languages: 'English, Marathi, Hindi', portfolio: 'https://portfolio.example.com', about: 'Final-year engineering student interested in building practical web applications and learning modern frontend development.' }
};

export const applications = [
  { id: 'APP-1058', role: 'Junior Frontend Developer', company: 'BrightPath Technologies', location: 'Pune, Maharashtra', applied: '18 Jun 2026', status: 'Under review' },
  { id: 'APP-1042', role: 'Graduate Engineer Trainee', company: 'Sahyadri Systems', location: 'Pimpri-Chinchwad, Maharashtra', applied: '10 Jun 2026', status: 'Shortlisted' },
  { id: 'APP-1021', role: 'React Developer Intern', company: 'PixelRoute Studio', location: 'Remote', applied: '02 Jun 2026', status: 'Interview scheduled' },
  { id: 'APP-0997', role: 'Software Engineer Trainee', company: 'OrbitEdge', location: 'Mumbai, Maharashtra', applied: '25 May 2026', status: 'Not selected' }
];

export const messages = [
  { id: 1, from: 'Actify Career Team', subject: 'Welcome to your Actify profile', preview: 'Your profile is ready. Add your education and skills to improve your visibility.', date: 'Today', unread: true, body: 'Welcome to Actify! Your sample profile is ready to explore. Add your education, experience and skills to keep your profile up to date. This is a demonstration message for the frontend assignment.' },
  { id: 2, from: 'BrightPath Technologies', subject: 'Application status update', preview: 'Your application is currently under review by our hiring team.', date: 'Yesterday', unread: true, body: 'Thank you for applying for the Junior Frontend Developer position. Your application is currently under review. We will update the status here when the next step is available.' },
  { id: 3, from: 'Actify Assessments', subject: 'Frontend assessment completed', preview: 'Your assessment result is now available in Test Results.', date: '20 Jun 2026', unread: false, body: 'Your React fundamentals assessment has been completed. Visit the Test Results page to review your score and topic-wise performance.' },
  { id: 4, from: 'Sahyadri Systems', subject: 'Interview preparation notes', preview: 'Please review the role details before your scheduled discussion.', date: '18 Jun 2026', unread: false, body: 'Your application has moved to the shortlisted stage. Please review the role description and keep your project details ready for the upcoming discussion.' }
];

export const testResults = [
  { id: 'TST-201', title: 'React Fundamentals', category: 'Frontend Development', date: '20 Jun 2026', score: 86, total: 100, result: 'Passed' },
  { id: 'TST-198', title: 'JavaScript Basics', category: 'Programming', date: '12 Jun 2026', score: 78, total: 100, result: 'Passed' },
  { id: 'TST-184', title: 'HTML & CSS Assessment', category: 'Web Design', date: '30 May 2026', score: 92, total: 100, result: 'Passed' },
  { id: 'TST-171', title: 'Core Java Quiz', category: 'Programming', date: '15 May 2026', score: 61, total: 100, result: 'Passed' }
];
