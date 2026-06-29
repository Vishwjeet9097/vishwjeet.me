import React, { useRef, useState } from 'react';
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
    const [showAllProjects, setShowAllProjects] = useState(false);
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

                {/* Premium "Available for Hire" Status Pill */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-40 mb-6 inline-flex items-center gap-3 rounded-full border border-white/5 bg-white/5 px-4 py-2 backdrop-blur-md"
                >
                    <div className="relative flex h-2 w-2 items-center justify-center">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                    </div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
                        AVAILABLE FOR HIRE
                    </span>
                </motion.div>

                {/* Main Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    className="text-center mb-8 md:mb-12 max-w-[90%] px-2 z-10"
                >
                    <h1 className="font-hero text-[clamp(40px,8vw,120px)] leading-[0.85] uppercase tracking-normal text-white mb-6 md:mb-8">
                        HIRE A <span className="text-transparent bg-clip-text bg-gradient-to-b from-primary to-[#8a2f00]">TRUSTED</span><br />
                        DEVELOPER
                    </h1>
                    <p className="text-base md:text-lg lg:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed mb-6">
                        <span className="text-white font-semibold">5+ years</span> of experience delivering scalable web applications.<br className="hidden md:block" />
                        <span className="md:inline block mt-1 md:mt-0"> Specialized in <span className="text-primary">Next.js, Tailwind CSS, Laravel</span> & microservices.</span>
                    </p>

                    <div className="flex flex-wrap justify-center gap-6 text-xs md:text-sm font-mono tracking-wider uppercase text-text-muted">
                        <span className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-primary" />
                            20+ Projects
                        </span>
                        <span className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-primary" />
                            99% Satisfaction
                        </span>
                    </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-wrap items-center justify-center gap-4 mb-4 md:mb-16 z-10 w-full px-4"
                >
                    <MagneticButton
                        icon={false}
                        onClick={() => {
                            const link = document.createElement('a');
                            link.href = '/Vishwjeet_resume.pdf';
                            link.download = 'Vishwjeet_resume.pdf';
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}
                    >
                        <span className="flex items-center gap-2 whitespace-nowrap"><Download size={18} /> Download CV</span>
                    </MagneticButton>
                    <MagneticButton
                        variant="ghost"
                        onClick={() => window.dispatchEvent(new CustomEvent('openClientInfoModal'))}
                    >
                        Hire Me
                    </MagneticButton>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="flex flex-col items-center gap-2 m-0 z-10"
                >
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">
                        Scroll
                    </span>
                    <div className="flex h-10 w-5 md:h-12 md:w-6 justify-center rounded-full border border-white/10 pt-1.5 md:pt-2">
                        <motion.div
                            animate={{
                                y: [0, 14, 0],
                                opacity: [1, 0, 1],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="h-1 w-1 md:h-1.5 md:w-1.5 rounded-full bg-primary"
                        />
                    </div>
                </motion.div>

                {/* 3D Resume Preview with Annotations - Paper on Desk Effect */}
                <motion.div
                    style={{ y, opacity }}
                    className="relative w-full max-w-[90%] perspective-2000 px-4 md:px-0"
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
                        className="relative bg-surface backdrop-blur-xl rounded-xl md:rounded-2xl shadow-2xl shadow-primary/5 border border-white/5 overflow-hidden group"
                    >
                        {/* Animated Glowing Border using CSS Mask */}
                        <div
                            className="absolute inset-0 rounded-xl md:rounded-2xl pointer-events-none z-20 overflow-hidden"
                            style={{
                                padding: '1.5px', // Thickness of the border glow
                                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                WebkitMaskComposite: 'xor',
                                maskComposite: 'exclude',
                            }}
                        >
                            <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#DD4D06_50%,transparent_100%)] opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>

                        {/* Resume Content */}
                        <div className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-12">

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
                                        highlights={["Angular", "Ionic", "Microservices Architecture", "Performance Optimization", "RESTful APIs"]}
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
                                        period="Dec 2022 - Jan 2023"
                                        description="Engineered university management systems covering registration, exams, and course management. Managed backend development and implemented role-based access controls for enhanced security. Embraced Agile methodologies to optimize project management."
                                        highlights={["University Management System", "Role-based Access", "Agile Methodologies"]}
                                    />
                                    <ExperienceItem
                                        title="Software Developer"
                                        company="Globussoft Pvt. Ltd"
                                        period="Sep 2021 - Oct 2022"
                                        description="Contributed to the development of client-facing applications with a focus on responsive design and user accessibility. Assisted in building and maintaining REST APIs and supported Docker-based deployments with CI/CD configurations."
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
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20 pointer-events-none z-10" />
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

                    {/* Premium Quality Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="absolute -bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 z-30"
                    >
                        <div className="relative group cursor-pointer transition-transform duration-300 hover:scale-[1.02]">
                            {/* Hover Glow Behind */}
                            <div className="absolute -inset-2 bg-gradient-to-r from-primary/30 to-primary/0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Glass Pill */}
                            <div className="relative flex items-center gap-3 md:gap-4 px-5 md:px-6 py-2.5 md:py-3 rounded-full bg-[#120800]/80 backdrop-blur-2xl border border-white/10 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)]">

                                {/* Animated Shield Icon */}
                                <div className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/5 bg-black overflow-hidden flex-shrink-0 shadow-[0_0_15px_rgba(221,77,6,0.2)] group-hover:shadow-[0_0_20px_rgba(221,77,6,0.4)] transition-shadow duration-500">
                                    {/* Rotating gradient border effect */}
                                    <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#DD4D06_50%,transparent_100%)] opacity-70" />
                                    {/* Inner circle to mask center */}
                                    <div className="absolute inset-[1.5px] bg-[#120800] rounded-full flex items-center justify-center">
                                        <Shield size={14} className="text-primary md:w-4 md:h-4" />
                                    </div>
                                </div>

                                {/* Typography */}
                                <div className="flex flex-col pr-2 md:pr-4">
                                    <span className="text-xs md:text-sm font-bold text-white tracking-wide">
                                        Premium Quality
                                    </span>
                                    <span className="text-[9px] md:text-[10px] text-text-muted font-mono tracking-widest uppercase mt-0.5">
                                        Guaranteed Delivery
                                    </span>
                                </div>

                            </div>
                        </div>
                    </motion.div>

                    {/* Reflection effect */}
                    <div className="hidden md:block absolute -bottom-20 left-0 right-0 h-32 bg-gradient-to-b from-white/5 to-transparent blur-2xl rounded-[100%]" />
                </motion.div>


            </section>

            {/* Featured Projects Section */}
            <section id="projects" className="py-16 md:py-24 lg:py-32 px-4 md:px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />

                <div className="w-full max-w-[90%] mx-auto relative">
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

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 relative z-10">
                        {/* Angel Monkey Project */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="group relative p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-[32px] bg-[#0a0500]/60 backdrop-blur-xl border border-white/5 hover:border-primary/30 transition-all duration-700 overflow-hidden cursor-pointer"
                        >
                            {/* Hover inner glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6 transition-transform duration-500 group-hover:-translate-y-1">
                                    <Sparkles size={12} className="text-primary md:w-4 md:h-4" />
                                    <span className="text-[10px] md:text-xs text-primary font-mono tracking-widest uppercase">E-Commerce</span>
                                </div>
                                <h3 className="text-2xl md:text-3xl font-hero font-bold text-white mb-4 group-hover:text-primary transition-colors duration-500">
                                    <a href="https://angelmonkey.in/" target="_blank" rel="noopener noreferrer" className="hover:underline decoration-primary/50 underline-offset-4">
                                        Angel Monkey Ecommerce
                                    </a>
                                </h3>
                                <div className="text-sm md:text-base text-text-muted leading-relaxed mb-8 space-y-4">
                                    <p>Developed a comprehensive eCommerce platform using Next.js, Laravel, and MySQL, focusing on delivering a seamless shopping experience with cutting-edge web technologies.</p>
                                    <ul className="list-disc pl-4 space-y-2">
                                        <li><strong className="text-white/90 font-medium">Backend Development:</strong> Implemented robust Laravel APIs for secure user authentication, product management, and order processing. Integrated AWS S3 bucket for efficient image storage.</li>
                                        <li><strong className="text-white/90 font-medium">Frontend Development:</strong> Designed a responsive user interface with Next.js and Tailwind CSS for an intuitive shopping experience across devices.</li>
                                        <li><strong className="text-white/90 font-medium">Feature Integration:</strong> Added functionalities such as user account management, product search, and payment gateways with role-based access controls.</li>
                                        <li><strong className="text-white/90 font-medium">Performance:</strong> Applied caching and database indexing strategies to enhance application speed and scalability alongside a comprehensive admin dashboard.</li>
                                    </ul>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {['Next.js', 'Laravel', 'MySQL', 'AWS S3', 'Tailwind'].map((tech) => (
                                        <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 text-white/70 text-[10px] md:text-xs font-mono tracking-wide rounded-md">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs md:text-sm text-text-muted border-t border-white/5 pt-6">
                                    <span className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(221,77,6,0.8)]" />
                                        <span className="text-xs uppercase tracking-wider font-semibold text-white/80">Secure Transactions</span>
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(221,77,6,0.8)]" />
                                        <span className="text-xs uppercase tracking-wider font-semibold text-white/80">Admin Dashboard</span>
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* The Bodhi Films Project */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="group relative p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-[32px] bg-[#0a0500]/60 backdrop-blur-xl border border-white/5 hover:border-blue-500/30 transition-all duration-700 overflow-hidden cursor-pointer"
                        >
                            {/* Hover inner glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 transition-transform duration-500 group-hover:-translate-y-1">
                                    <Sparkles size={12} className="text-blue-400 md:w-4 md:h-4" />
                                    <span className="text-[10px] md:text-xs text-blue-400 font-mono tracking-widest uppercase">CRM & Dynamic Web</span>
                                </div>
                                <h3 className="text-2xl md:text-3xl font-hero font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-500">
                                    <a href="https://thebodhifilms.in/" target="_blank" rel="noopener noreferrer" className="hover:underline decoration-blue-500/50 underline-offset-4">
                                        The Bodhi Films
                                    </a>
                                </h3>
                                <div className="text-sm md:text-base text-text-muted leading-relaxed mb-8 space-y-4">
                                    <p>A completely dynamic production house website integrated with a powerful CRM panel for comprehensive content monitoring and management.</p>
                                    <ul className="list-disc pl-4 space-y-2">
                                        <li><strong className="text-white/90 font-medium">Frontend:</strong> Engineered a highly interactive and visually stunning UI using React and Tailwind CSS.</li>
                                        <li><strong className="text-white/90 font-medium">Backend:</strong> Built a robust server-side architecture using Laravel and MySQL for seamless data management.</li>
                                        <li><strong className="text-white/90 font-medium">CRM Integration:</strong> Implemented a full-featured CRM panel allowing the client to monitor and manage all dynamic aspects.</li>
                                        <li><strong className="text-white/90 font-medium">Performance Optimization:</strong> Applied caching strategies and optimized database queries to ensure rapid load times for media-heavy content.</li>
                                        <li><strong className="text-white/90 font-medium">Deployment & CI/CD:</strong> Set up automated deployment pipelines and version control using Git, ensuring smooth and reliable updates.</li>
                                    </ul>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {['React', 'Tailwind', 'Laravel', 'MySQL', 'Git'].map((tech) => (
                                        <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 text-white/70 text-[10px] md:text-xs font-mono tracking-wide rounded-md">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs md:text-sm text-text-muted border-t border-white/5 pt-6">
                                    <span className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                                        <span className="text-xs uppercase tracking-wider font-semibold text-white/80">CRM Panel</span>
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                                        <span className="text-xs uppercase tracking-wider font-semibold text-white/80">Dynamic Content</span>
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Hidden/Expanded Projects Row */}
                    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 relative z-10 mt-6 md:mt-8 lg:mt-12 transition-all duration-1000 overflow-hidden ${showAllProjects ? 'max-h-[3000px]' : 'max-h-[220px] md:max-h-[280px]'}`}>
                        
                        {!showAllProjects && (
                            <div className="absolute inset-0 z-50 flex flex-col items-center justify-end pb-8 md:pb-12">
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0500] via-[#0a0500]/95 to-transparent pointer-events-none" />
                                <div className="relative z-10 cursor-pointer pointer-events-auto" onClick={(e) => { e.stopPropagation(); setShowAllProjects(true); }}>
                                        <MagneticButton 
                                            onClick={() => setShowAllProjects(true)}
                                            icon={false}
                                            className="px-8 py-4 bg-white text-black hover:bg-primary hover:text-white font-bold rounded-full shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-all duration-500 cursor-pointer"
                                        >
                                            <span className="flex items-center gap-2 whitespace-nowrap">
                                                View All Projects <ArrowRight size={18} />
                                            </span>
                                        </MagneticButton>
                                </div>
                            </div>
                        )}

                        {/* Plantation at Home Project */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className={`group relative p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-[32px] bg-[#0a0500]/60 backdrop-blur-xl border border-white/5 transition-all duration-700 overflow-hidden ${showAllProjects ? 'hover:border-green-500/30 cursor-pointer' : ''}`}
                        >
                            {/* Hover inner glow */}
                            <div className={`absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-transparent transition-opacity duration-700 pointer-events-none ${showAllProjects ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'}`} />

                            <div className={`relative z-10 transition-all duration-700 ${!showAllProjects ? 'opacity-40 select-none pointer-events-none blur-[1px]' : ''}`}>
                                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-6 transition-transform duration-500 ${showAllProjects ? 'group-hover:-translate-y-1' : ''}`}>
                                    <Sparkles size={12} className="text-green-400 md:w-4 md:h-4" />
                                    <span className="text-[10px] md:text-xs text-green-400 font-mono tracking-widest uppercase">E-Commerce</span>
                                </div>
                                <h3 className={`text-2xl md:text-3xl font-hero font-bold text-white mb-4 transition-colors duration-500 ${showAllProjects ? 'group-hover:text-green-400' : ''}`}>Plantation At Home</h3>
                                <div className="text-sm md:text-base text-text-muted leading-relaxed mb-8 space-y-4">
                                    <p>Developed a comprehensive online nursery plant selling platform utilizing Angular, SCSS, Bootstrap, and Laravel REST API with MySQL, creating an intuitive web application for plant enthusiasts.</p>
                                    <ul className="list-disc pl-4 space-y-2">
                                        <li>Developed responsive frontend with Angular's latest version, implementing dynamic components for seamless product browsing and user interaction using SCSS and Bootstrap.</li>
                                        <li>Constructed robust Laravel REST APIs with secure endpoints for product management, user authentication, and order processing.</li>
                                        <li>Designed an efficient MySQL database schema for inventory and transaction tracking.</li>
                                        <li>Implemented a comprehensive admin dashboard with role-based access control, enabling full website management including product inventory, user accounts, and order processing.</li>
                                    </ul>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {['Angular', 'Laravel', 'MySQL', 'Bootstrap', 'SCSS'].map((tech) => (
                                        <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 text-white/70 text-[10px] md:text-xs font-mono tracking-wide rounded-md">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs md:text-sm text-text-muted border-t border-white/5 pt-6">
                                    <span className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                                        <span className="text-xs uppercase tracking-wider font-semibold text-white/80">REST API</span>
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                                        <span className="text-xs uppercase tracking-wider font-semibold text-white/80">Responsive Design</span>
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Tripatakaland Travel Agency */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className={`group relative p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-[32px] bg-[#0a0500]/60 backdrop-blur-xl border border-white/5 transition-all duration-700 overflow-hidden ${showAllProjects ? 'hover:border-violet-500/30 cursor-pointer' : ''}`}
                        >
                            {/* Hover inner glow */}
                            <div className={`absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-transparent transition-opacity duration-700 pointer-events-none ${showAllProjects ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'}`} />

                            <div className={`relative z-10 transition-all duration-700 ${!showAllProjects ? 'opacity-40 select-none pointer-events-none blur-[1px]' : ''}`}>
                                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6 transition-transform duration-500 ${showAllProjects ? 'group-hover:-translate-y-1' : ''}`}>
                                    <Sparkles size={12} className="text-violet-400 md:w-4 md:h-4" />
                                    <span className="text-[10px] md:text-xs text-violet-400 font-mono tracking-widest uppercase">Travel Agency</span>
                                </div>
                                <h3 className={`text-2xl md:text-3xl font-hero font-bold text-white mb-4 transition-colors duration-500 ${showAllProjects ? 'group-hover:text-violet-400' : ''}`}>Tripatakaland Travels</h3>
                                    <ul className="list-disc pl-4 space-y-2">
                                        <li><strong className="text-white/90 font-medium">Frontend Development:</strong> Developed a dynamic and responsive user interface with Angular and Tailwind CSS for seamless package browsing.</li>
                                        <li><strong className="text-white/90 font-medium">Backend Architecture:</strong> Built a scalable RESTful API with Laravel and MySQL to handle real-time bookings and content updates.</li>
                                        <li><strong className="text-white/90 font-medium">Role-based Access Control:</strong> Implemented secure, multi-tier authentication for admins, travel agents, and end customers.</li>
                                        <li><strong className="text-white/90 font-medium">Dynamic Packaging:</strong> Created an advanced package management system allowing admins to instantly update itineraries, pricing, and availability.</li>
                                    </ul>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {['Angular', 'Laravel', 'Tailwind', 'MySQL', 'Bootstrap'].map((tech) => (
                                        <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 text-white/70 text-[10px] md:text-xs font-mono tracking-wide rounded-md">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-6 text-xs md:text-sm text-text-muted border-t border-white/5 pt-6">
                                    <span className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                                        <span className="text-xs uppercase tracking-wider font-semibold text-white/80">Dynamic Packages</span>
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                                        <span className="text-xs uppercase tracking-wider font-semibold text-white/80">Role-based Access</span>
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Show Less Button */}
                    <div className={`flex justify-center mt-12 transition-all duration-700 ${showAllProjects ? 'opacity-100 h-auto' : 'opacity-0 h-0 overflow-hidden pointer-events-none'}`}>
                        <div className="relative z-10 cursor-pointer pointer-events-auto" onClick={(e) => { e.stopPropagation(); setShowAllProjects(false); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                            <MagneticButton 
                                onClick={() => {
                                    setShowAllProjects(false);
                                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                icon={false}
                                className="px-8 py-4 bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 font-bold rounded-full transition-all duration-500 cursor-pointer"
                            >
                                <span className="flex items-center gap-2 whitespace-nowrap">
                                    Show Less Projects <ArrowRight className="-rotate-90" size={18} />
                                </span>
                            </MagneticButton>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section - Why Hire Me */}
            <section className="py-16 md:py-24 lg:py-32 px-4 md:px-6 relative">
                <div className="w-full max-w-[90%] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16 md:mb-24"
                    >
                        <span className="text-primary font-mono text-[10px] md:text-xs tracking-widest uppercase mb-4 block">
                            Why Hire Me
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
                            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Trusted</span> Tech Partner
                        </h2>
                        <p className="text-sm md:text-lg text-text-muted max-w-2xl mx-auto font-mono tracking-wide">
                            Delivering excellence in every project with proven expertise and dedication.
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
            <section className="py-12 md:py-16 lg:py-20 px-4 md:px-6 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(221,77,6,0.05)_0%,transparent_70%)] pointer-events-none" />
                <div className="w-full max-w-[90%] mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-4 bg-[#0a0500]/80 backdrop-blur-3xl border border-white/10 rounded-[2rem] md:rounded-[4rem] p-10 md:p-12 lg:p-16 shadow-[0_0_50px_-20px_rgba(221,77,6,0.2)]"
                    >
                        <StatItem value="5+" label="Years Experience" />
                        <div className="hidden md:block w-[1px] h-20 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
                        <StatItem value="20+" label="Projects Delivered" />
                        <div className="hidden md:block w-[1px] h-20 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
                        <StatItem value="100%" label="Client Satisfaction" />
                        <div className="hidden md:block w-[1px] h-20 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
                        <StatItem value="Remote" label="Work Style" />
                    </motion.div>
                </div>
            </section>

            {/* Massive CTA Section */}
            <section className="py-24 md:py-32 lg:py-40 px-4 md:px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(221,77,6,0.15)_0%,transparent_60%)] pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="max-w-5xl mx-auto text-center relative z-10"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 md:mb-10 shadow-xl shadow-black/50">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
                        </span>
                        <span className="text-xs font-mono tracking-widest text-white/80 uppercase">Available For New Projects</span>
                    </div>

                    <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-hero font-bold text-white mb-6 md:mb-8 tracking-tight uppercase leading-[0.9]">
                        Let's Build <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 drop-shadow-[0_0_30px_rgba(221,77,6,0.3)]">Something Epic</span>
                    </h2>

                    <p className="text-base md:text-xl text-text-muted mb-10 md:mb-12 max-w-2xl mx-auto px-4 font-mono tracking-wide">
                        Transforming bold ideas into premium digital experiences. Whether you need a freelance expert or a long-term technical partner.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center px-4 max-w-md sm:max-w-none mx-auto">
                        <MagneticButton
                            className="h-16 md:h-20 px-8 md:px-12 bg-primary text-black hover:bg-white font-bold text-lg md:text-xl flex items-center gap-3 justify-center w-full sm:w-auto uppercase tracking-wide rounded-full shadow-[0_0_30px_rgba(221,77,6,0.3)] transition-all"
                            onClick={() => window.dispatchEvent(new CustomEvent('openClientInfoModal'))}
                        >
                            <span className="flex items-center gap-2 whitespace-nowrap"><Mail size={24} /> Start a Project</span>
                        </MagneticButton>
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('openWhatsAppModal'))}
                            className="h-16 md:h-20 px-8 md:px-12 rounded-full border border-white/20 text-white hover:bg-white hover:text-black font-bold transition-all duration-300 text-lg md:text-xl flex items-center justify-center w-full sm:w-auto uppercase tracking-wide bg-white/5 backdrop-blur-md"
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
            className="group relative p-8 md:p-10 rounded-2xl md:rounded-[32px] bg-[#0a0500]/60 backdrop-blur-xl border border-white/5 hover:border-primary/30 transition-all duration-700 overflow-hidden cursor-pointer shadow-xl hover:shadow-[0_20px_40px_-10px_rgba(221,77,6,0.15)]"
        >
            {/* Background Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 group-hover:border-primary/30 transition-all duration-500">
                    {icon}
                </div>
                <h3 className="text-xl md:text-2xl font-hero font-bold text-white mb-4 group-hover:text-primary transition-colors duration-500">{title}</h3>
                <p className="text-sm md:text-base text-text-muted leading-relaxed font-mono tracking-wide">{description}</p>
            </div>
        </motion.div>
    );
}

function StatItem({ value, label }: any) {
    return (
        <div className="text-center group w-full md:w-auto">
            <div className="text-4xl md:text-5xl lg:text-6xl font-hero font-bold text-white mb-2 md:mb-3 group-hover:scale-110 group-hover:text-primary transition-all duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">{value}</div>
            <div className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-primary/80">{label}</div>
        </div>
    );
}
