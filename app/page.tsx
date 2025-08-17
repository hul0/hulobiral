"use client";
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Shield, Lock, Eye, Terminal, Mail, Github, Linkedin, ChevronDown, Code, Briefcase, Award, GraduationCap, BookOpen, Star, Heart } from 'lucide-react';
import ProfileCard from './COmponents/ProfileCard/ProfileCard'
// Define a type for the section IDs to ensure type safety.
// This will be correctly recognized with a tsconfig.json file and a .tsx file extension.
type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'publications' | 'awards' | 'volunteer' | 'interests' | 'contact';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  // Ensure ALL refs are typed this way: useRef<Element>(null)
  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const experienceRef = useRef<HTMLElement>(null);
  const educationRef = useRef<HTMLElement>(null);
  const publicationsRef = useRef<HTMLElement>(null);
  const awardsRef = useRef<HTMLElement>(null);
  const volunteerRef = useRef<HTMLElement>(null);
  const interestsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const sectionRefs = {
  home: homeRef,
  about: aboutRef,
  skills: skillsRef,
  projects: projectsRef,
  experience: experienceRef,
  education: educationRef,
  publications: publicationsRef,
  awards: awardsRef,
  volunteer: volunteerRef,
  interests: interestsRef,
  contact: contactRef,
};
  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px', // Triggers when the section is in the middle of the viewport
    threshold: 0,
  };

  // Type the 'entries' parameter to avoid 'any' type error
  const handleIntersect = useCallback((entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id as SectionId);
      }
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const refs = Object.values(sectionRefs);

    refs.forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      refs.forEach(ref => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, [handleIntersect]);

  // Type the 'sectionId' parameter
  const scrollToSection = (sectionId: SectionId): void => {
    const ref = sectionRefs[sectionId];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skillsData = [
    { category: 'Offensive Security', icon: Shield, items: ['Penetration Testing', 'Vulnerability Assessment', 'Red Team Operations', 'Exploit Development', 'Web Application Security', 'Mobile Application Security', 'API Security Testing', 'Wireless Security', 'Social Engineering', 'Phishing Simulations'] },
    { category: 'Defensive Security', icon: Lock, items: ['Incident Response', 'Security Information and Event Management (SIEM)', 'Endpoint Detection and Response (EDR)', 'Threat Hunting', 'Digital Forensics', 'Security Operations Center (SOC) Analysis', 'Network Intrusion Detection/Prevention', 'Malware Analysis', 'Vulnerability Management', 'Security Hardening'] },
    { category: 'Tools & Technologies', icon: Terminal, items: ['Metasploit Framework', 'Nmap', 'Burp Suite', 'Wireshark', 'Kali Linux', 'Parrot OS', 'Python (Scripting, Automation)', 'Bash Scripting', 'PowerShell', 'Docker', 'Kubernetes', 'Splunk', 'ELK Stack (Elasticsearch, Logstash, Kibana)', 'Snort', 'Suricata', 'Volatility Framework'] },
    { category: 'Cloud Security', icon: Code, items: ['AWS Security', 'Azure Security', 'Google Cloud Security', 'Container Security', 'Serverless Security', 'DevSecOps Integration', 'Cloud Access Security Broker (CASB)', 'Cloud Security Posture Management (CSPM)', 'Identity and Access Management (IAM) in Cloud', 'Data Security in Cloud'] },
    { category: 'OSINT & Reconnaissance', icon: Eye, items: ['Open Source Intelligence Gathering', 'Footprinting', 'Passive Reconnaissance', 'Active Reconnaissance', 'Shodan', 'Censys', 'Maltego', 'TheHarvester', 'Google Dorking', 'Social Media Intelligence'] },
    { category: 'Compliance & Governance', icon: Award, items: ['GDPR Compliance', 'HIPAA Compliance', 'ISO 27001 Implementation', 'NIST Cybersecurity Framework', 'PCI DSS Compliance', 'Risk Management Frameworks', 'Security Policies Development', 'Audit Preparation', 'Compliance Reporting', 'Data Privacy Regulations'] },
    { category: 'Cryptography', icon: Lock, items: ['Symmetric Encryption', 'Asymmetric Encryption', 'Hashing Algorithms', 'Digital Signatures', 'PKI Management', 'SSL/TLS Protocols', 'Quantum Cryptography Concepts', 'Homomorphic Encryption', 'Blockchain Security', 'Cryptographic Key Management'] },
    { category: 'Reverse Engineering', icon: Code, items: ['Binary Analysis', 'Disassembly', 'Debugging', 'IDA Pro', 'Ghidra', 'OllyDbg', 'Assembly Language', 'Malware Reverse Engineering', 'Software Vulnerability Discovery', 'Patch Analysis'] },
    { category: 'Network Security', icon: Shield, items: ['Firewall Configuration', 'Intrusion Detection Systems (IDS)', 'Intrusion Prevention Systems (IPS)', 'VPN Technologies (IPsec, SSL VPN)', 'Network Segmentation', 'DNS Security', 'Routing Protocols Security', 'Wireless Network Security (WPA3, EAP)', 'NAC (Network Access Control)', 'DDoS Mitigation'] },
    { category: 'Application Security', icon: Terminal, items: ['Secure Coding Practices', 'SAST (Static Application Security Testing)', 'DAST (Dynamic Application Security Testing)', 'SCA (Software Composition Analysis)', 'Threat Modeling', 'Security Architecture Review', 'OWASP Top 10', 'API Security Best Practices', 'Container Image Scanning', 'Runtime Application Self-Protection (RASP)'] },
  ];

  const certifications = [
    { name: 'OSCP', issuer: 'Offensive Security' },
    { name: 'CISSP', issuer: 'ISC2' },
    { name: 'CEH', issuer: 'EC-Council' },
    { name: 'Security+', issuer: 'CompTIA' },
    { name: 'CRTP', issuer: 'RTO' },
    { name: 'CISM', issuer: 'ISACA' },
    { name: 'CCSP', issuer: 'ISC2' },
    { name: 'GCIH', issuer: 'GIAC' },
    { name: 'GPEN', issuer: 'GIAC' },
    { name: 'OSWE', issuer: 'Offensive Security' },
    { name: 'eJPTv2', issuer: 'eLearnSecurity' },
    { name: 'PMP', issuer: 'PMI' },
  ];

  const projects = [
    { id: 1, title: 'Automated Vulnerability Scanner', description: 'Python tool for automated web vulnerability scanning (XSS, SQLi, CSRF).', technologies: ['Python', 'Scrapy', 'Requests'], github: '#', live: '#', icon: <Code className="w-6 h-6 text-green-400" /> },
    { id: 2, title: 'SIEM Log Analyzer', description: 'ELK stack platform for security event aggregation and visualization.', technologies: ['Elasticsearch', 'Logstash', 'Kibana', 'Docker'], github: '#', live: '#', icon: <Eye className="w-6 h-6 text-green-400" /> },
    { id: 3, title: 'Custom C2 Framework', description: 'Basic C2 framework for red team operations, focusing on stealth.', technologies: ['Python', 'Flask', 'Sockets'], github: '#', live: '#', icon: <Shield className="w-6 h-6 text-green-400" /> },
    { id: 4, title: 'Secure File Transfer Protocol', description: 'Implemented secure file transfer with encryption and integrity checks.', technologies: ['Python', 'Cryptography'], github: '#', live: '#', icon: <Lock className="w-6 h-6 text-green-400" /> },
    { id: 5, title: 'Network Traffic Analyzer', description: 'Tool for real-time network traffic analysis and anomaly detection.', technologies: ['Python', 'Scapy', 'Pandas'], github: '#', live: '#', icon: <Terminal className="w-6 h-6 text-green-400" /> },
    { id: 6, title: 'Cloud Security Policy Enforcer', description: 'Automated script to enforce security policies in AWS environments.', technologies: ['Python', 'Boto3', 'AWS CLI'], github: '#', live: '#', icon: <Code className="w-6 h-6 text-green-400" /> },
    { id: 7, title: 'Malware Sandbox Environment', description: 'Isolated environment for safe malware analysis and behavioral tracking.', technologies: ['Virtualization', 'Python', 'Cuckoo Sandbox'], github: '#', live: '#', icon: <Shield className="w-6 h-6 text-green-400" /> },
    { id: 8, title: 'OSINT Automation Tool', description: 'Script to automate OSINT data collection from various public sources.', technologies: ['Python', 'BeautifulSoup', 'Requests'], github: '#', live: '#', icon: <Eye className="w-6 h-6 text-green-400" /> },
    { id: 9, title: 'Container Security Scanner', description: 'Tool for scanning Docker images for known vulnerabilities and misconfigurations.', technologies: ['Docker', 'Python', 'Clair'], github: '#', live: '#', icon: <Lock className="w-6 h-6 text-green-400" /> },
    { id: 10, title: 'Password Cracking Utility', description: 'Educational tool demonstrating various password cracking techniques.', technologies: ['Python', 'Hashcat', 'John the Ripper'], github: '#', live: '#', icon: <Terminal className="w-6 h-6 text-green-400" /> },
    { id: 11, title: 'Blockchain Security Audit Framework', description: 'Framework for auditing smart contracts for common vulnerabilities.', technologies: ['Solidity', 'Python', 'Mythril'], github: '#', live: '#', icon: <Code className="w-6 h-6 text-green-400" /> },
    { id: 12, title: 'IoT Device Vulnerability Tester', description: 'Toolkit for identifying security flaws in common IoT devices.', technologies: ['Python', 'Firmware Analysis', 'Hardware Hacking'], github: '#', live: '#', icon: <Shield className="w-6 h-6 text-green-400" /> },
  ];

  const experience = [
    { id: 1, title: 'Senior Penetration Tester', company: 'CyberGuard Solutions', years: '2022 - Present', description: ['Led red team engagements and advanced penetration tests for Fortune 500 clients.', 'Developed custom exploits and tools for bypassing security controls.', 'Mentored junior security analysts and contributed to internal knowledge base.', 'Conducted comprehensive vulnerability assessments and provided actionable remediation strategies.', 'Managed client relationships and presented findings to executive leadership.'] },
    { id: 2, title: 'Security Analyst', company: 'TechSecure Innovations', years: '2019 - 2022', description: ['Performed network and web application penetration testing.', 'Assisted in incident response activities, including forensics and containment.', 'Configured and monitored SIEM solutions for threat detection.', 'Developed security awareness training materials for employees.', 'Participated in security architecture reviews and design discussions.'] },
    { id: 3, title: 'Junior Cybersecurity Intern', company: 'Digital Fortress Inc.', years: '2018 - 2019', description: ['Assisted in vulnerability scanning and reporting.', 'Researched emerging threats and security vulnerabilities.', 'Supported the security team with daily operational tasks.', 'Learned about various cybersecurity frameworks and best practices.', 'Contributed to documentation and standard operating procedures.'] },
    { id: 4, title: 'IT Support Specialist', company: 'Global Tech Services', years: '2017 - 2018', description: ['Provided technical support for hardware and software issues.', 'Managed user accounts and access permissions.', 'Implemented basic network security measures.', 'Troubleshooted system outages and performance problems.', 'Educated users on IT security best practices.'] },
    { id: 5, title: 'Freelance Security Consultant', company: 'Self-Employed', years: '2016 - Present', description: ['Provided independent security consulting services to small businesses.', 'Conducted security audits and penetration tests.', 'Offered advice on data protection and compliance.', 'Developed custom security solutions based on client needs.', 'Managed multiple projects simultaneously.'] },
  ];

  const education = [
    { id: 1, degree: 'Master of Science in Cybersecurity', institution: 'University of Cybernetics', years: '2020 - 2022', details: 'Specialization in Advanced Penetration Testing and Digital Forensics. Thesis: "Novel Approaches to Cloud Security Exploitation".' },
    { id: 2, degree: 'Bachelor of Technology in Computer Science', institution: 'Institute of Advanced Technology', years: '2016 - 2020', details: 'Focused on algorithms, data structures, and network programming. Project: "Secure Communication Protocol Design".' },
    { id: 3, degree: 'Certified Ethical Hacker Program', institution: 'Cyber Security Academy', years: '2018', details: 'Intensive bootcamp covering ethical hacking methodologies and tools.' },
  ];

  const publications = [
    { id: 1, title: 'Exploiting Misconfigurations in Serverless Architectures', journal: 'Journal of Cybersecurity Research', date: 'March 2023', link: '#' },
    { id: 2, title: 'A Comprehensive Guide to Modern Phishing Attack Vectors', journal: 'Cyber Defense Magazine', date: 'January 2023', link: '#' },
    { id: 3, title: 'Automated Threat Hunting with Machine Learning in SIEM Systems', journal: 'International Conference on Information Security', date: 'November 2022', link: '#' },
    { id: 4, title: 'The Evolving Landscape of Mobile Application Security Threats', journal: 'Security Today', date: 'August 2022', link: '#' },
    { id: 5, title: 'Post-Quantum Cryptography: Challenges and Future Directions', journal: 'Cryptographic Review', date: 'May 2022', link: '#' },
  ];

  const awards = [
    { id: 1, name: 'Cybersecurity Professional of the Year', year: '2023', issuer: 'Global Security Forum' },
    { id: 2, name: 'Top Performer in Red Team Operations', year: '2022', issuer: 'CyberGuard Solutions' },
    { id: 3, name: 'Innovation in Digital Forensics Award', year: '2021', issuer: 'TechSecure Innovations' },
    { id: 4, name: 'Outstanding Contribution to Open Source Security', year: '2020', issuer: 'Community Recognition' },
    { id: 5, name: 'Dean\'s List Scholar', year: '2019, 2020, 2021', issuer: 'University of Cybernetics' },
  ];

  const volunteerWork = [
    { id: 1, role: 'Cybersecurity Mentor', organization: 'Youth Cyber League', years: '2021 - Present', description: 'Mentoring aspiring cybersecurity students on foundational concepts and practical skills.' },
    { id: 2, role: 'Security Awareness Speaker', organization: 'Local Community Centers', years: '2020 - Present', description: 'Conducting workshops on online safety and basic cybersecurity hygiene for the public.' },
    { id: 3, role: 'CTF Challenge Developer', organization: 'Hacker\'s Guild', years: '2019 - 2021', description: 'Designed and implemented Capture The Flag (CTF) challenges for cybersecurity competitions.' },
  ];

  const interests = [
    'Reverse Engineering', 'Malware Analysis', 'Competitive Hacking (CTFs)', 'Blockchain Security', 'IoT Security',
    'Cloud Native Security', 'AI in Cybersecurity', 'Quantum Computing', 'Privacy Enhancing Technologies', 'Open Source Software',
    'Technical Blogging', 'Mentoring', 'Cybersecurity Research', 'Homelab Setup', 'Networking Protocols',
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-green-400 font-mono relative">
      {/* Background element */}
      <div className="fixed inset-0 bg-gray-950 z-0"></div>
      
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-sm border-b border-green-500/30">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          <div className="text-xl font-bold text-green-400">hul0@security:~$</div>
          <div className="hidden md:flex space-x-6">
            {(Object.keys(sectionRefs) as SectionId[]).map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`px-2 py-1 transition-colors duration-300 hover:text-green-300 ${activeSection === section ? 'text-green-300 font-bold bg-green-900/30' : 'text-gray-400'}`}
              >
                ./{section}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" ref={homeRef} className="relative min-h-screen flex items-center justify-center px-6 z-10">
        <div className="text-center">
         
          <div className="mb-6 relative animate-pulse">
            <Shield className="w-24 h-24 mx-auto text-green-400" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Lock className="w-8 h-8 text-green-300" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-3 text-green-400 leading-tight">
            RUPAM GHOSH
          </h1>
        <div>
             <ProfileCard

  name="Rupam Ghosh"

  title="Cybersecurity Engineer"

  handle="hul0"

  status="Online"

  contactText="Contact Me"

  avatarUrl=""

  showUserInfo={true}

  enableTilt={true}

  enableMobileTilt={false}

  onContactClick={() => console.log('Contact clicked')}
  showBehindGradient = {false}

/>
        </div>
          <div className="text-2xl md:text-3xl mb-4 text-green-300 inline-block">
            <span className="border-r-2 border-green-400 pr-2 animate-[blink_1s_step-end_infinite]">
              hul0
            </span>
          </div>
          
          <p className="text-lg md:text-xl mb-6 text-gray-300 max-w-2xl mx-auto">
            Cybersecurity Professional | Ethical Hacker | Digital Guardian
          </p>
          
          <div className="flex justify-center space-x-6 mb-10">
            <Terminal className="w-8 h-8 text-green-400" />
            <Eye className="w-8 h-8 text-green-400" />
            <Shield className="w-8 h-8 text-green-400" />
          </div>
          
          <button
            onClick={() => scrollToSection('about')}
            className="mt-6 bg-green-600 text-gray-950 font-bold py-3 px-6 flex items-center justify-center mx-auto hover:bg-green-500 transition-colors duration-300"
          >
            Explore <ChevronDown className="w-5 h-5 ml-2" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="relative py-20 px-6 z-10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./about</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
              <div className="w-48 h-48 bg-gray-800 border-2 border-green-500 p-1">
                <img
                  src="https://placehold.co/192x192/1a202c/68d391?text=Rupam"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-black/50 p-6 border border-green-500/20">
                <p className="text-gray-300 leading-relaxed text-base">
                  Greetings, digital voyager! I'm Rupam Ghosh, also known in the cyber realm as hul0. With a deep-seated passion for cybersecurity, I specialize in dissecting complex systems to identify and neutralize threats before they can cause harm. My journey in this dynamic field has equipped me with a robust skill set in offensive security, incident response, and building resilient digital defenses.
                </p>
              </div>
              
              <div className="bg-black/50 p-6 border border-green-500/20">
                <p className="text-gray-300 leading-relaxed text-base">
                  I thrive on the challenge of outsmarting adversaries, constantly learning and adapting to the ever-evolving threat landscape. My mission is to safeguard critical infrastructure and sensitive data, ensuring a secure digital future for individuals and organizations alike. Let's collaborate to fortify your defenses.
                </p>
              </div>
            </div>
          </div>
           <div className="bg-black/50 p-6 border border-green-500/20 mt-10">
                <h3 className="text-xl font-bold mb-4 text-green-400 flex items-center">
                  <Award className="w-5 h-5 mr-2 text-green-500" /> Certifications
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {certifications.map((cert, index) => (
                    <div key={index} className="bg-green-900/20 px-3 py-2 text-center text-green-300 border border-green-500/30 text-sm">
                      <span className="font-semibold">{cert.name}</span>
                    </div>
                  ))}
                </div>
              </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" ref={skillsRef} className="relative py-20 px-6 bg-black/20 z-10">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./skills</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillsData.map((category, catIndex) => (
              <div key={catIndex} className="bg-black/50 p-6 border border-green-500/20">
                <div className="flex items-center mb-4">
                  <category.icon className="w-6 h-6 text-green-400 mr-3 shrink-0" />
                  <h3 className="text-xl font-bold text-green-300">{category.category}</h3>
                </div>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {category.items.map((skill, skillIndex) => (
                    <li key={skillIndex} className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1 shrink-0">▹</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={projectsRef} className="relative py-20 px-6 z-10">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./projects</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-black/50 p-6 border border-green-500/20 flex flex-col">
                <div className="flex items-center mb-3">
                  {project.icon}
                  <h3 className="text-xl font-bold text-green-300 ml-3">{project.title}</h3>
                </div>
                <p className="text-gray-400 leading-relaxed mb-4 text-base flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="bg-green-900/30 text-green-300 text-xs px-2 py-1 border border-green-500/40">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4 text-sm mt-auto">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-green-400 hover:text-green-300 transition-colors">
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-green-400 hover:text-green-300 transition-colors">
                      <Eye className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" ref={experienceRef} className="relative py-20 px-6 bg-black/20 z-10">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./experience</span>
          </h2>
          
          <div className="relative border-l-2 border-green-500/50 pl-8">
            {experience.map((job) => (
              <div key={job.id} className="mb-10 last:mb-0 relative">
                <div className="absolute -left-[18px] top-1 w-8 h-8 bg-gray-950 border-2 border-green-500 flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-green-400" />
                </div>
                <div className="bg-black/50 p-6 border border-green-500/20">
                  <h3 className="text-xl font-bold text-green-300">{job.title}</h3>
                  <p className="text-base text-gray-400 mb-1">{job.company}</p>
                  <p className="text-sm text-gray-500 mb-3">{job.years}</p>
                  <ul className="space-y-2 text-gray-300 text-base">
                    {job.description.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-green-500 mr-2 mt-1">▪</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" ref={educationRef} className="relative py-20 px-6 z-10">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./education</span>
          </h2>
          
          <div className="relative border-l-2 border-green-500/50 pl-8">
            {education.map((edu) => (
              <div key={edu.id} className="mb-10 last:mb-0 relative">
                <div className="absolute -left-[18px] top-1 w-8 h-8 bg-gray-950 border-2 border-green-500 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-green-400" />
                </div>
                <div className="bg-black/50 p-6 border border-green-500/20">
                  <h3 className="text-xl font-bold text-green-300">{edu.degree}</h3>
                  <p className="text-base text-gray-400 mb-1">{edu.institution}</p>
                  <p className="text-sm text-gray-500 mb-3">{edu.years}</p>
                  <p className="text-gray-300 text-base">{edu.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" ref={publicationsRef} className="relative py-20 px-6 bg-black/20 z-10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./publications</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {publications.map((pub) => (
              <div key={pub.id} className="bg-black/50 p-6 border border-green-500/20">
                <h3 className="text-xl font-bold text-green-300 mb-2">{pub.title}</h3>
                <p className="text-base text-gray-400 mb-1">Journal: {pub.journal}</p>
                <p className="text-sm text-gray-500 mb-3">Date: {pub.date}</p>
                <a href={pub.link} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-green-400 text-sm hover:text-green-300 transition-colors">
                  <BookOpen className="w-4 h-4" />
                  <span>Read More</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section id="awards" ref={awardsRef} className="relative py-20 px-6 z-10">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./awards</span>
          </h2>
          
          <div className="relative border-l-2 border-green-500/50 pl-8">
            {awards.map((award) => (
              <div key={award.id} className="mb-10 last:mb-0 relative">
                <div className="absolute -left-[18px] top-1 w-8 h-8 bg-gray-950 border-2 border-green-500 flex items-center justify-center">
                  <Star className="w-4 h-4 text-green-400" />
                </div>
                <div className="bg-black/50 p-6 border border-green-500/20">
                  <h3 className="text-xl font-bold text-green-300">{award.name}</h3>
                  <p className="text-base text-gray-400 mb-1">Year: {award.year}</p>
                  <p className="text-sm text-gray-500">Issuer: {award.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Section */}
      <section id="volunteer" ref={volunteerRef} className="relative py-20 px-6 bg-black/20 z-10">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./volunteer</span>
          </h2>
          
          <div className="relative border-l-2 border-green-500/50 pl-8">
            {volunteerWork.map((vol) => (
              <div key={vol.id} className="mb-10 last:mb-0 relative">
                <div className="absolute -left-[18px] top-1 w-8 h-8 bg-gray-950 border-2 border-green-500 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-green-400" />
                </div>
                <div className="bg-black/50 p-6 border border-green-500/20">
                  <h3 className="text-xl font-bold text-green-300">{vol.role}</h3>
                  <p className="text-base text-gray-400 mb-1">{vol.organization}</p>
                  <p className="text-sm text-gray-500 mb-3">{vol.years}</p>
                  <p className="text-gray-300 text-base">{vol.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section id="interests" ref={interestsRef} className="relative py-20 px-6 z-10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./interests</span>
          </h2>
          
          <div className="bg-black/50 p-8 border border-green-500/20">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-gray-300 text-base">
              {interests.map((interest, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-green-500 mr-2 font-bold text-lg">#</span> {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={contactRef} className="relative py-20 px-6 z-10">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-12 text-green-400">
            <span className="border-b-2 border-green-500 pb-2">./contact</span>
          </h2>
          
          <div className="bg-black/50 p-8 border border-green-500/20">
            <p className="text-lg text-gray-300 mb-6">
              Ready to secure your digital infrastructure? Let's connect.
            </p>
            
            <form className="space-y-4 text-left">
              <div>
                <label htmlFor="name" className="block text-green-400 text-sm font-bold mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="border border-green-500/30 w-full py-2 px-3 text-gray-200 bg-gray-800/50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-green-400 text-sm font-bold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="border border-green-500/30 w-full py-2 px-3 text-gray-200 bg-gray-800/50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-green-400 text-sm font-bold mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="border border-green-500/30 w-full py-2 px-3 text-gray-200 bg-gray-800/50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-green-600 text-gray-950 font-bold py-3 px-5 w-full flex items-center justify-center hover:bg-green-500 transition-colors"
              >
                <Mail className="w-5 h-5 mr-2" /> Send Message
              </button>
            </form>

            <div className="flex justify-center space-x-6 mt-8">
              <a href="mailto:hul0@security.com" className="flex items-center space-x-2 text-green-400 hover:text-green-300 transition-colors">
                <Mail className="w-6 h-6" />
                <span className="text-base">Email</span>
              </a>
              
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-green-400 hover:text-green-300 transition-colors">
                <Github className="w-6 h-6" />
                <span className="text-base">GitHub</span>
              </a>
              
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-green-400 hover:text-green-300 transition-colors">
                <Linkedin className="w-6 h-6" />
                <span className="text-base">LinkedIn</span>
              </a>
            </div>
          </div>
          
          <div className="text-center mt-10">
            <p className="text-gray-500 text-xs">
              hul0@security:~$ echo "Stay secure, stay vigilant"
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black/80 py-6 px-6 border-t border-green-500/20 z-10">
        <div className="container mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Rupam Ghosh (hul0). All systems secured.
          </p>
        </div>
      </footer>

      {/* Global styles and keyframes for animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');
        
        body, .font-mono {
          font-family: 'Space Mono', monospace;
        }

        @keyframes blink {
          50% {
            border-color: transparent;
          }
        }
      `}</style>
    </div>
  );
}
