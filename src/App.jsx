import React from 'react';

export default function App() {
  const profile = {
    name: 'PRITHVI VINAYAK P',
    role: 'Computer Science Engineer',
    location: 'India',
    email: 'prithvivinayak15@gmail.com',
    phone: '+91 7025896692',
    linkedin: 'https://www.linkedin.com/in/prithvi-vinayak-p-a75405381',
    resumeUrl: '/Prithvi_resume.pdf',

    careerObjective: `Computer Science engineer with experience in AI-driven systems, NLP, and full-stack development, seeking to contribute to innovative projects in scalable software, intelligent systems, and cloud-based solutions. Passionate about building impactful applications that combine technical excellence with real-world value, while growing within a culture of research, collaboration, and innovation.`,

    education: {
      degree: 'B.Tech in Computer Science and Engineering',
      college: 'Sree Buddha College of Engineering, Pattoor',
      period: '2022 - 2026',
      cgpa: '6.89'
    },

    certifications: [
      "Cloud Computing Course (2024) - Teachnook, Collaboration with Cognizance'24 IIT Roorkee",
      'Internship in Python Programming (2025) - STEM Robotics International'
    ],

    technicalSkills: {
      programming: ['Python', 'C'],
      web: ['HTML', 'CSS', 'Node.js'],
      databases: ['MySQL'],
      coreInterests: ['AI & ML', 'Software Development']
    },

    projects: [
      {
        title: 'Personalised News Aggregator',
        subtitle: 'News App',
        desc: 'Built a custom news aggregation platform integrating Google News API, Reddit API, and weather/stock modules for personalized real-time updates. Implemented topic-based filtering, Reddit search, and a responsive UI with optimized content delivery for improved user experience.'
      },
      {
        title: 'Depression Severity Prediction System (DESP-TRACK)',
        subtitle: 'DESP-TRACK',
        desc: 'Developed a speech-based depression severity prediction model using prosodic and semantic features with a hybrid BiLSTM-€“TimeDistributed CNN architecture. Engineered a feature extraction pipeline (MFCCs, pitch, BERT embeddings), improving prediction accuracy on the DAIC-WOZ clinical dataset.'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-sky-50 text-slate-800">
      <div className="max-w-4xl mx-auto p-6">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-sky-700">{profile.name}</h1>
            <p className="text-sm mt-1">{profile.role} -€¢ {profile.location}</p>
            <div className="mt-2 text-xs text-slate-600">
              <span>{profile.email}</span>
              <span className="mx-2">-€¢</span>
              <span>{profile.phone}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href={profile.resumeUrl} className="inline-block px-4 py-2 bg-sky-600 text-white rounded-lg shadow hover:opacity-95" download>
              Download CV
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm underline">Linked In</a>
          </div>
        </header>

        <section className="mt-8 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold text-sky-700">Career Objective</h2>
          <p className="mt-3 text-slate-700 leading-relaxed">{profile.careerObjective}</p>
        </section>

        <section className="mt-6 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold text-sky-700">Projects</h2>
          <div className="mt-3 space-y-4">
            {profile.projects.map((p, i) => (
              <div key={i} className="p-4 border rounded-lg">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-slate-600 italic">{p.subtitle}</p>
                <p className="mt-2 text-slate-700">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold text-sky-700">Education</h2>
          <div className="mt-3">
            <h3 className="font-semibold">{profile.education.degree}</h3>
            <p className="text-sm text-slate-600">{profile.education.college} -€¢ {profile.education.period}</p>
            <p className="text-sm text-slate-700 mt-2">CGPA: {profile.education.cgpa}</p>
          </div>
        </section>

        <section className="mt-6 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold text-sky-700">Certifications</h2>
          <ul className="mt-3 list-disc list-inside text-slate-700">
            {profile.certifications.map((c, idx) => <li key={idx}>{c}</li>)}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold text-sky-700 mb-3">Technical Skills</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold">Programming</h4>
              <p className="text-sm mt-1">{profile.technicalSkills.programming.join(', ')}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold">Web & Databases</h4>
              <p className="text-sm mt-1">{profile.technicalSkills.web.join(', ')} -€¢ {profile.technicalSkills.databases.join(', ')}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold">Core Interests</h4>
              <p className="text-sm mt-1">{profile.technicalSkills.coreInterests.join(', ')}</p>
            </div>
          </div>
        </section>

        <section className="mt-8 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold text-sky-700">Contact</h2>
          <p className="mt-3 text-slate-700">Email: <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a></p>
          <p className="mt-1 text-slate-700">Phone: {profile.phone}</p>
          <p className="mt-1 text-slate-700">LinkedIn: <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline">Profile</a></p>
        </section>

        <footer className="mt-6 text-center text-sm text-slate-500">Generated from resume.</footer>
      </div>
    </div>
  );
}



