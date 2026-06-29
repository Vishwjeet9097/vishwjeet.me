import React, { useRef } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
    Download,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    GraduationCap,
    Award,
    Code2,
    Sparkles,
    CheckCircle,
    Star,
    TrendingUp,
    Zap,
    ArrowRight,
    Globe,
    Github,
    Linkedin,
    Shield,
    Clock,
    DollarSign,
    User
} from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const Route = createFileRoute('/resume')({
    component: ResumePage
});

function ResumePage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Smooth spring physics for paper-like movement
    const springConfig = { stiffness: 100, damping: 30, mass: 1 };

    const y = useSpring(useTransform(scrollYProgress, [0, 0.5], [0, -100]), springConfig);
    const opacity = useSpring(useTransform(scrollYProgress, [0, 0.3], [1, 0.8]), springConfig);
    const scale = useSpring(useTransform(scrollYProgress, [0, 0.5], [0.95, 1]), springConfig);

    // Paper tilt effect - starts tilted like on desk, becomes flat on scroll
    // Reduced tilt for mobile, full tilt for desktop
    const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.3], [25, 0]), springConfig);
    const rotateY = useSpring(useTransform(scrollYProgress, [0, 0.3], [-8, 0]), springConfig);
    const rotateZ = useSpring(useTransform(scrollYProgress, [0, 0.3], [2, 0]), springConfig);

    // Floating annotations data - Real achievements
    const annotations = [
        { text: "Managed 20+ projects", position: { top: '15%', left: '10%' }, delay: 0.3 },
        { text: "90% client satisfaction", position: { top: '35%', right: '8%' }, delay: 0.5 },
        { text: "Expert in Development", position: { top: '48%', left: '12%' }, delay: 0.7 },
        { text: "Microservices Architecture", position: { top: '70%', right: '10%' }, delay: 0.9 }
    ];

    // Freelance trust indicators
    const trustBadges = [
        { icon: <Clock size={20} />, label: "Fast Delivery", color: "text-green-400" },
        { icon: <Shield size={20} />, label: "Quality Assured", color: "text-blue-400" },
        { icon: <DollarSign size={20} />, label: "Fair Pricing", color: "text-yellow-400" },
    ];

    return (
        <div ref={containerRef} className="bg-background min-h-screen text-white selection:bg-primary/30 selection:text-white overflow-hidden">

            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-6 py-24 md:py-32">

                {/* Animated Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-violet-500/20 blur-[120px] rounded-full opacity-50 dark:opacity-100" />
                    <div className="absolute top-[30%] left-1/4 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full" />

                    {/* Animated Stars/Particles */}
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-primary/30 rounded-full"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                opacity: [0, 1, 0],
                                scale: [0, 1, 0],
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                            }}
                        />
                    ))}
                </div>

                {/* Trust Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center gap-3 mb-6 md:mb-8 w-full max-w-2xl"
                >
                    <div className="flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 rounded-full bg-surface/50 backdrop-blur-md border border-white/10">
                        <div className="flex -space-x-3">
                            {[
                                { bg: 'bg-gradient-to-br from-blue-500 to-cyan-500', text: 'V', ring: 'ring-blue-400/30' },
                                { bg: 'bg-gradient-to-br from-blue-500 to-purple-500', text: 'I', ring: 'ring-violet-400/30' },
                                { bg: 'bg-gradient-to-br from-pink-500 to-rose-500', text: 'S', ring: 'ring-pink-400/30' },
                                { bg: 'bg-gradient-to-br from-orange-500 to-amber-500', text: 'H', ring: 'ring-orange-400/30' },
                                { bg: 'bg-gradient-to-br from-red-500 to-purple-600', text: 'U', ring: 'ring-orange-400/30' }
                            ].map((item, i) => (
                                <div 
                                    key={i} 
                                    className={`w-7 h-7 md:w-9 md:h-9 rounded-full ${item.bg} border-2 border-background flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 ring-2 ${item.ring}`}
                                >
                                    <span className="text-white text-xs md:text-sm font-bold font-display">{item.text}</span>
                                </div>
                            ))}
                        </div>
                        <span className="text-xs md:text-sm text-text-muted">Trusted by <span className="text-white font-semibold">20+</span> clients globally</span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap justify-center">
                        {trustBadges.map((badge, i) => (
                            <div key={i} className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-full bg-surface/30 backdrop-blur-md border border-white/10">
                                <span className={`${badge.color} scale-90 md:scale-100`}>{badge.icon}</span>
                                <span className="text-[10px] md:text-xs text-text-muted whitespace-nowrap">{badge.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Main Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-center mb-6 md:mb-8 max-w-5xl px-2"
                >
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[1.1] md:leading-[1.0] tracking-tighter mb-4 md:mb-6">
                        Hire a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-500 to-fuchsia-500">Trusted</span><br />
                        Full-Stack Developer
                    </h1>
                    <p className="text-base md:text-lg lg:text-xl text-text-muted max-w-3xl mx-auto leading-relaxed mb-4 px-4">
                        <span className="text-white font-semibold">5+ years</span> of experience delivering scalable web applications.<br className="hidden md:block" />
                        <span className="md:inline block mt-1 md:mt-0"> Specialized in <span className="text-primary">Next.js, Tailwind CSS, Laravel and More...</span></span>
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 md:gap-4 text-xs md:text-sm text-text-muted px-4">
                        <span className="flex items-center gap-1.5 md:gap-2">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0" />
                            <span className="whitespace-nowrap">20+ Projects</span>
                        </span>
                        <span className="flex items-center gap-1.5 md:gap-2">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0" />
                            <span className="whitespace-nowrap">99% Satisfaction</span>
                        </span>
                        <span className="flex items-center gap-1.5 md:gap-2">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0" />
                            <span className="whitespace-nowrap">Available Now</span>
                        </span>
                    </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-12 md:mb-16 z-10 w-full max-w-md sm:max-w-none px-4 justify-center"
                >
                    <MagneticButton 
                        className="h-12 md:h-14 px-6 md:px-8 bg-primary text-black hover:bg-white font-bold text-sm md:text-base flex items-center gap-2 justify-center w-full sm:w-auto"
                        onClick={() => {
                            const link = document.createElement('a');
                            link.href = '/Vishwjeet_resume.pdf';
                            link.download = 'Vishwjeet_resume.pdf';
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}
                    >
                        <Download size={18} className="md:w-5 md:h-5" /> Download CV
                    </MagneticButton>
                    <button
                        onClick={() => window.dispatchEvent(new CustomEvent('openClientInfoModal'))}
                        className="h-12 md:h-14 px-6 md:px-8 rounded-full border border-white/20 text-white hover:bg-white/5 font-medium transition-colors flex items-center gap-2 justify-center text-sm md:text-base w-full sm:w-auto"
                    >
                        Hire Me <ArrowRight size={16} className="md:w-[18px] md:h-[18px]" />
                    </button>
                </motion.div>

                {/* 3D Resume Preview with Annotations - Paper on Desk Effect */}
                <motion.div
                    style={{ y, opacity }}
                    className="relative w-full max-w-5xl perspective-2000 px-4 md:px-0"
                >
                    {/* Main Resume Card - Tilted like paper on desk */}
                    <motion.div
                        initial={{ 
                            opacity: 0, 
                            rotateX: window.innerWidth < 768 ? 15 : 35, 
                            rotateY: window.innerWidth < 768 ? -5 : -10, 
                            y: window.innerWidth < 768 ? 50 : 100, 
                            scale: window.innerWidth < 768 ? 0.95 : 0.9 
                        }}
                        animate={{ 
                            opacity: 1, 
                            rotateX: window.innerWidth < 768 ? 12 : 25, 
                            rotateY: window.innerWidth < 768 ? -4 : -8, 
                            y: 0, 
                            scale: window.innerWidth < 768 ? 0.98 : 0.95 
                        }}
                        transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            transformStyle: 'preserve-3d',
                            rotateX,
                            rotateY,
                            rotateZ,
                            scale,
                        }}
                        className="relative bg-surface backdrop-blur-xl rounded-xl md:rounded-2xl shadow-2xl shadow-primary/5 border border-white/10 overflow-hidden"
                    >
                        {/* Resume Content */}
                        <div className="p-4 sm:p-6 md:p-8 lg:p-12">

                            {/* Header */}
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 pb-4 md:pb-6 border-b border-white/10">
                                <div className="w-full md:w-auto">
                                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-1 md:mb-2">VISHWJEET KUMAR</h2>
                                    <p className="text-base md:text-lg text-primary font-medium">SOFTWARE ENGINEER</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Sparkles size={12} className="text-primary md:w-[14px] md:h-[14px]" />
                                        <span className="text-[10px] md:text-xs text-primary font-mono uppercase tracking-wider">Managed 20+ projects</span>
                                    </div>
                                </div>
                                <div className="flex gap-2 md:gap-3 mt-3 md:mt-0">
                                    <a href="https://vishwjeet.me" target="_blank" rel="noopener noreferrer" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted hover:text-primary transition-colors">
                                        <Globe size={16} className="md:w-[18px] md:h-[18px]" />
                                    </a>
                                    <a href="https://github.com/vishwjeet9097" target="_blank" rel="noopener noreferrer" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted hover:text-primary transition-colors">
                                        <Github size={16} className="md:w-[18px] md:h-[18px]" />
                                    </a>
                                    <a href="https://www.linkedin.com/in/vishwjeet-kumar-5848711b9/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted hover:text-primary transition-colors">
                                        <Linkedin size={16} className="md:w-[18px] md:h-[18px]" />
                                    </a>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 mb-6 md:mb-8">
                                <div className="flex items-center gap-2 text-xs md:text-sm text-text-muted">
                                    <Mail size={14} className="text-primary flex-shrink-0 md:w-4 md:h-4" />
                                    <span className="truncate">info.vishwjeetkumar@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs md:text-sm text-text-muted">
                                    <Phone size={14} className="text-primary flex-shrink-0 md:w-4 md:h-4" />
                                    <span>+91 9097490427</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs md:text-sm text-text-muted">
                                    <MapPin size={14} className="text-primary flex-shrink-0 md:w-4 md:h-4" />
                                    <span>India (Remote)</span>
                                </div>
                            </div>

                            {/* Professional Summary */}
                            <div className="mb-6 md:mb-8">
                                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-2 md:mb-3 flex items-center gap-2">
                                    <Sparkles size={16} className="text-primary md:w-5 md:h-5" />
                                    SUMMARY
                                </h3>
                                <p className="text-sm md:text-base text-text-muted leading-relaxed">
                                    Dedicated software engineer with a solid background in developing reliable, high-performance systems.
                                    Skilled at solving complex technical problems and creating innovative solutions that drive business growth.
                                </p>
                                <div className="mt-3 md:mt-4 inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
                                    <Sparkles size={12} className="text-primary md:w-[14px] md:h-[14px]" />
                                    <span className="text-[10px] md:text-xs text-primary font-semibold">90% client satisfaction</span>
                                </div>
                            </div>

                            {/* Skills */}
                            <div className="mb-6 md:mb-8">
                                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-3 md:mb-4 flex items-center gap-2">
                                    <Code2 size={16} className="text-primary md:w-5 md:h-5" />
                                    SKILLS
                                </h3>
                                <div className="space-y-2 md:space-y-3">
                                    <div>
                                        <p className="text-[10px] md:text-xs font-mono text-text-muted mb-1.5 md:mb-2 uppercase tracking-wider">Frontend Technologies</p>
                                        <div className="flex flex-wrap gap-1.5 md:gap-2">
                                            {['React', 'Angular', 'Next.js', 'Bootstrap', 'Tailwind', 'TypeScript', 'JavaScript'].map((skill) => (
                                                <span key={skill} className="px-2 md:px-3 py-1 md:py-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full text-[10px] md:text-sm font-medium">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[10px] md:text-xs font-mono text-text-muted mb-1.5 md:mb-2 uppercase tracking-wider">Backend Technologies</p>
                                        <div className="flex flex-wrap gap-1.5 md:gap-2">
                                            {['PHP', 'Laravel', 'Java', 'Spring Boot', 'MySQL', 'REST APIs'].map((skill) => (
                                                <span key={skill} className="px-2 md:px-3 py-1 md:py-1.5 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full text-[10px] md:text-sm font-medium">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[10px] md:text-xs font-mono text-text-muted mb-1.5 md:mb-2 uppercase tracking-wider">DevOps & Tools</p>
                                        <div className="flex flex-wrap gap-1.5 md:gap-2">
                                            {['Docker', 'AWS', 'GIT', 'Bitbucket', 'Agile', 'CI/CD'].map((skill) => (
                                                <span key={skill} className="px-2 md:px-3 py-1 md:py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] md:text-sm font-medium">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-3 md:mt-4 inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
                                    <Sparkles size={12} className="text-primary md:w-[14px] md:h-[14px]" />
                                    <span className="text-[10px] md:text-xs text-primary font-semibold">Expert in React & Node.js</span>
                                </div>
                            </div>

                            {/* Experience */}
                            <div className="mb-6 md:mb-8">
                                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-3 md:mb-4 flex items-center gap-2">
                                    <Briefcase size={16} className="text-primary md:w-5 md:h-5" />
                                    WORK EXPERIENCE
                                </h3>
                                <div className="space-y-4 md:space-y-6">
                                    <ExperienceItem
                                        title="Software Engineer"
                                        company="National E-Governance Division (DIC), MeITY, New delhi"
                                        period="Jun 2025 - Present"
                                        description="Spearheaded the development of web applications using microservices architecture. Managed frontend and backend systems, focusing on performance optimization. Collaborated in an Agile environment, designing RESTful APIs."
                                        highlights={["Angular","Ionic","Microservices Architecture", "Performance Optimization", "RESTful APIs"]}
                                    />
                                    <ExperienceItem
                                        title="Full-Stack Developer"
                                        company="Simpliaxis Pvt. Ltd"
                                        period="Feb 2024 - Jan 2025"
                                        description="Engineered university management systems covering registration, exams, and course management. Implemented role-based access controls for enhanced security."
                                        highlights={["University Management System", "Role-based Access", "Agile Methodologies"]}
                                    />
                                    <ExperienceItem
                                        title="Full-Stack Developer"
                                        company="Volmint Technology"
                                        period="Dec 2022 - Jan 2024"
                                        description="Engineered university management systems covering registration, exams, and course management. Implemented role-based access controls for enhanced security."
                                        highlights={["University Management System", "Role-based Access", "Agile Methodologies"]}
                                    />
                                    <ExperienceItem
                                        title="Software Developer"
                                        company="Globussoft Pvt. Ltd"
                                        period="Sep 2021 - Oct 2022"
                                        description="Contributed to client-facing applications with responsive design. Built REST APIs and supported Docker-based deployments with CI/CD configurations."
                                        highlights={["REST APIs", "Docker", "CI/CD"]}
                                    />
                                </div>
                            </div>

                            {/* Education */}
                            <div>
                                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-3 md:mb-4 flex items-center gap-2">
                                    <GraduationCap size={16} className="text-primary md:w-5 md:h-5" />
                                    EDUCATION
                                </h3>
                                <div className="space-y-3 md:space-y-4">
                                    <EducationItem
                                        degree="Master of Computer Application"
                                        institution="Gaya College, Gaya (Magadh University)"
                                        year="2020-2022"
                                    />
                                    <EducationItem
                                        degree="Bachelor of Computer Application"
                                        institution="Gaya College, Gaya (Magadh University)"
                                        year="2016-2019"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Gradient Overlay for depth */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20 pointer-events-none" />
                    </motion.div>

                    {/* Floating Annotations */}
                    {annotations.map((annotation, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: annotation.delay }}
                            className="absolute hidden lg:block"
                            style={annotation.position}
                        >
                            <div className="relative">
                                <div className="px-4 py-2 rounded-lg bg-surface/90 backdrop-blur-xl border border-primary/30 shadow-lg">
                                    <div className="flex items-center gap-2">
                                        <Sparkles size={14} className="text-primary" />
                                        <span className="text-xs font-medium text-white whitespace-nowrap">{annotation.text}</span>
                                    </div>
                                </div>
                                {/* Connector line */}
                                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
                            </div>
                        </motion.div>
                    ))}

                    {/* Match Score Badge - Freelance Ready */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="absolute -bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-auto"
                    >
                        <div className="px-4 md:px-6 py-2 md:py-3 rounded-full bg-gradient-to-r from-green-500/20 to-primary/20 backdrop-blur-xl border border-green-500/30 shadow-xl">
                            <div className="flex items-center gap-2 md:gap-3 justify-center">
                                <div className="relative">
                                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-3 md:border-4 border-green-500/30 flex items-center justify-center">
                                        <span className="text-lg md:text-xl font-bold text-green-400">90</span>
                                    </div>
                                    <motion.div
                                        className="absolute inset-0 rounded-full border-3 md:border-4 border-green-500"
                                        style={{
                                            clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 90%)',
                                        }}
                                        initial={{ rotate: -90 }}
                                        animate={{ rotate: 270 }}
                                        transition={{ duration: 1.5, delay: 1.5 }}
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-xs md:text-sm font-bold text-white">Available Now</div>
                                    <div className="text-[10px] md:text-xs text-text-muted">for freelance work</div>
                                </div>
                                <CheckCircle size={16} className="text-green-400 md:w-5 md:h-5 flex-shrink-0" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Reflection effect */}
                    <div className="hidden md:block absolute -bottom-20 left-0 right-0 h-32 bg-gradient-to-b from-white/5 to-transparent blur-2xl rounded-[100%]" />
                </motion.div>
            </section>

            {/* Featured Projects Section */}
            <section className="py-16 md:py-24 lg:py-32 px-4 md:px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />

                <div className="max-w-7xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-8 md:mb-12 lg:mb-16"
                    >
                        <span className="text-primary font-mono text-[10px] md:text-xs tracking-widest uppercase mb-3 md:mb-4 block">
                            Featured Work
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 md:mb-6 px-4">
                            Projects That <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">Drive Results</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8 relative z-10">
                        {/* Angel Monkey Project */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="group relative p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl bg-surface/50 border border-white/10 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_50px_-10px_rgba(0,240,255,0.3)]"
                        >
                            <div>
                                <div className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-3 md:mb-4">
                                    <Sparkles size={10} className="text-primary md:w-3 md:h-3" />
                                    <span className="text-[10px] md:text-xs text-primary font-semibold">E-Commerce</span>
                                </div>
                                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-2 md:mb-3">Angel Monkey Ecommerce</h3>
                                <p className="text-xs md:text-sm text-text-muted leading-relaxed mb-3 md:mb-4">
                                    Comprehensive eCommerce platform using Next.js, Laravel, and MySQL with AWS S3 integration.
                                    Features robust authentication, payment gateways, and admin dashboard.
                                </p>
                                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                                    {['Next.js', 'Laravel', 'MySQL', 'AWS S3', 'Tailwind'].map((tech) => (
                                        <span key={tech} className="px-2 py-0.5 md:py-1 bg-white/5 text-text-muted text-[10px] md:text-xs rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs md:text-sm text-text-muted">
                                    <span className="flex items-center gap-1">
                                        <CheckCircle size={12} className="text-green-400 md:w-[14px] md:h-[14px]" />
                                        <span className="text-[10px] md:text-xs">Secure Transactions</span>
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <CheckCircle size={12} className="text-green-400 md:w-[14px] md:h-[14px]" />
                                        <span className="text-[10px] md:text-xs">Admin Dashboard</span>
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Plantation at Home Project */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="group relative p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl bg-surface/50 border border-white/10 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_50px_-10px_rgba(0,240,255,0.3)]"
                        >
                            <div>
                                <div className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-3 md:mb-4">
                                    <Sparkles size={10} className="text-green-400 md:w-3 md:h-3" />
                                    <span className="text-[10px] md:text-xs text-green-400 font-semibold">E-Commerce</span>
                                </div>
                                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-2 md:mb-3">Plantation At Home</h3>
                                <p className="text-xs md:text-sm text-text-muted leading-relaxed mb-3 md:mb-4">
                                    Online nursery platform built with Angular, SCSS, Bootstrap, and Laravel REST API.
                                    Features responsive design, product browsing, and comprehensive admin controls.
                                </p>
                                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                                    {['Angular', 'Laravel', 'MySQL', 'Bootstrap', 'SCSS'].map((tech) => (
                                        <span key={tech} className="px-2 py-0.5 md:py-1 bg-white/5 text-text-muted text-[10px] md:text-xs rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs md:text-sm text-text-muted">
                                    <span className="flex items-center gap-1">
                                        <CheckCircle size={12} className="text-green-400 md:w-[14px] md:h-[14px]" />
                                        <span className="text-[10px] md:text-xs">REST API</span>
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <CheckCircle size={12} className="text-green-400 md:w-[14px] md:h-[14px]" />
                                        <span className="text-[10px] md:text-xs">Responsive Design</span>
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Tripatakaland Travel Agency - Fading Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="group relative p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl bg-surface/50 border border-white/10 hover:border-violet-500/30 transition-all duration-500 hover:shadow-[0_0_50px_-10px_rgba(139,92,246,0.3)]"
                            style={{ opacity: 0.7, filter: 'blur(0.5px)', transform: 'scale(0.98)' }}
                        >
                            <div>
                                <div className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-3 md:mb-4">
                                    <Sparkles size={10} className="text-violet-500 md:w-3 md:h-3" />
                                    <span className="text-[10px] md:text-xs text-violet-500 font-semibold">Travel Agency</span>
                                </div>
                                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-2 md:mb-3">Tripatakaland Travels</h3>
                                <p className="text-xs md:text-sm text-text-muted leading-relaxed mb-3 md:mb-4">
                                    Modern travel agency platform for creating and managing dynamic travel packages. Features real-time content updates and role-based access for admins, agents, and customers.
                                </p>
                                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                                    {['Angular', 'Laravel', 'Tailwind', 'MySQL', 'Bootstrap'].map((tech) => (
                                        <span key={tech} className="px-2 py-0.5 md:py-1 bg-white/5 text-text-muted text-[10px] md:text-xs rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs md:text-sm text-text-muted">
                                    <span className="flex items-center gap-1">
                                        <CheckCircle size={12} className="text-green-400 md:w-[14px] md:h-[14px]" />
                                        <span className="text-[10px] md:text-xs">Dynamic Packages</span>
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <CheckCircle size={12} className="text-green-400 md:w-[14px] md:h-[14px]" />
                                        <span className="text-[10px] md:text-xs">Role-based Access</span>
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Gradient Fade Overlay - Melts into background */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="absolute bottom-0 left-0 right-0 h-64 md:h-80 pointer-events-none z-20"
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background backdrop-blur-sm" />
                        {/* Optional: View All Button */}
                        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.8 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-surface/80 backdrop-blur-xl border border-primary/30 text-white hover:bg-primary/10 hover:border-primary transition-all duration-300 shadow-lg hover:shadow-primary/20 flex items-center gap-2 group"
                            >
                                <span className="text-sm md:text-base font-medium">View All Projects</span>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform md:w-5 md:h-5" />
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section - Why Hire Me */}
            <section className="py-16 md:py-24 lg:py-32 px-4 md:px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <span className="text-primary font-mono text-xs tracking-widest uppercase mb-4 block">
                            Why Hire Me
                        </span>
                        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">Trusted</span> Tech Partner
                        </h2>
                        <p className="text-lg text-text-muted max-w-3xl mx-auto">
                            Delivering excellence in every project with proven expertise and dedication
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Zap className="text-primary" size={32} />}
                            title="Microservices Expert"
                            description="Specialized in building scalable applications with microservices architecture, ensuring modularity and high performance."
                            delay={0.1}
                        />
                        <FeatureCard
                            icon={<TrendingUp className="text-violet-400" size={32} />}
                            title="Fast Delivery"
                            description="Agile methodology ensures rapid development cycles without compromising quality. On-time, every time."
                            delay={0.2}
                        />
                        <FeatureCard
                            icon={<Star className="text-yellow-400" size={32} />}
                            title="Proven Track Record"
                            description="Successfully delivered 20+ projects for global clients with 90% satisfaction rate. Results that speak."
                            delay={0.3}
                        />
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 md:py-16 lg:py-20 px-4 md:px-6">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 bg-surface/50 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12"
                    >
                        <StatItem value="5+" label="Years Experience" />
                        <StatItem value="20+" label="Projects Completed" />
                        <StatItem value="90%" label="Client Satisfaction" />
                        <StatItem value="Remote" label="Work Style" />
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24 lg:py-32 px-4 md:px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center relative z-10"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 md:mb-6 px-4">
                        Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">build</span> something amazing?
                    </h2>
                    <p className="text-base md:text-lg text-text-muted mb-4 max-w-2xl mx-auto px-4">
                        Let's transform your ideas into reality. Available for freelance projects and long-term collaborations.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 md:gap-4 text-xs md:text-sm text-text-muted mb-8 md:mb-10 px-4">
                        <span className="flex items-center gap-1.5 md:gap-2">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0 md:w-4 md:h-4" />
                            <span className="whitespace-nowrap">Quick Response</span>
                        </span>
                        <span className="flex items-center gap-1.5 md:gap-2">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0 md:w-4 md:h-4" />
                            <span className="whitespace-nowrap">Flexible Hours</span>
                        </span>
                        <span className="flex items-center gap-1.5 md:gap-2">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0 md:w-4 md:h-4" />
                            <span className="whitespace-nowrap">Fair Pricing</span>
                        </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4 max-w-md sm:max-w-none mx-auto">
                        <MagneticButton className="h-14 md:h-16 px-8 md:px-10 bg-primary text-black hover:bg-white font-bold text-base md:text-lg flex items-center gap-2 justify-center w-full sm:w-auto" onClick={() => window.dispatchEvent(new CustomEvent('openClientInfoModal'))}>
                            <Mail size={18} className="md:w-[22px] md:h-[22px]" /> Start a Project
                        </MagneticButton>
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('openWhatsAppModal'))}
                            className="h-14 md:h-16 px-8 md:px-10 rounded-full border border-white/20 text-white hover:bg-white/5 font-medium transition-colors text-base md:text-lg flex items-center justify-center w-full sm:w-auto"
                        >
                            Chat on WhatsApp
                        </button>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}

// ---------------------------------------------------------
// Helper components matching the visual style of the new page
// ---------------------------------------------------------

function ExperienceItem({ title, company, period, description, highlights }: any) {
    return (
        <div className="border-l-2 border-primary/20 pl-4 md:pl-6 pb-6 md:pb-8 relative">
            <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(237,122,54,0.5)]"></div>
            <h4 className="text-lg md:text-xl font-bold text-white">{title}</h4>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-sm text-text-muted mb-2">
                <span className="font-semibold text-primary">{company}</span>
                <span className="hidden sm:inline text-white/30">•</span>
                <span>{period}</span>
            </div>
            <p className="text-sm md:text-base text-text-muted mb-3 leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2">
                {highlights.map((item: string, idx: number) => (
                    <span key={idx} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-white/70">
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}

function EducationItem({ degree, institution, year }: any) {
    return (
        <div className="p-4 rounded-xl bg-surface/50 border border-white/10">
            <h4 className="text-base md:text-lg font-bold text-white">{degree}</h4>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-sm text-text-muted mt-1">
                <span className="text-primary">{institution}</span>
                <span className="hidden sm:inline text-white/30">•</span>
                <span>{year}</span>
            </div>
        </div>
    );
}

function FeatureCard({ icon, title, description, delay }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="p-6 md:p-8 rounded-2xl bg-surface/50 border border-white/10 hover:border-primary/30 transition-colors"
        >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 md:mb-6">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
            <p className="text-sm md:text-base text-text-muted leading-relaxed">{description}</p>
        </motion.div>
    );
}

function StatItem({ value, label }: any) {
    return (
        <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500 mb-1 md:mb-2">{value}</div>
            <div className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-text-muted">{label}</div>
        </div>
    );
}
