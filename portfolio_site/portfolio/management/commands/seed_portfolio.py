from django.core.management.base import BaseCommand
from django.db import transaction

from portfolio.models import (
    Achievement,
    Education,
    Experience,
    SiteProfile,
    Skill,
    StatItem,
    Testimonial,
)


class Command(BaseCommand):
    help = "Idempotently seed the portfolio database with polished starter content."

    @transaction.atomic
    def handle(self, *args, **options):
        if not SiteProfile.objects.exists():
            SiteProfile.objects.create(
                full_name="Durga Verma",
                initials="DV",
                tagline="Educator, Star Director & Strategic Leader",
                availability_badge="Educator • Star Director • Strategic Leader",
                rotating_roles=(
                    "Dedicated Educator (8+ Years)\n"
                    "Star Director & Business Leader\n"
                    "Academic Mentor & Trainer\n"
                    "Strategic Growth Consultant"
                ),
                hero_summary=(
                    "Bridging eight years of classroom excellence with three years of "
                    "executive business leadership—empowering students, teams, and "
                    "organizations to grow with clarity and purpose."
                ),
                about_heading="Where Academic Wisdom Meets Executive Leadership",
                about_paragraphs=(
                    "I am a Bachelor of Education (B.Ed.) graduate from Balkumari College, Chitwan, "
                    "with a passion for transforming potential into measurable excellence. Over roughly "
                    "eight years in the teaching field, I honed the art of clear communication, "
                    "structured mentoring, curriculum leadership, and compassionate classroom guidance.\n\n"
                    "Expanding beyond academia, I spent three impactful years across diverse business "
                    "organizations—rising to the role of Star Director. That dual journey taught me how "
                    "to pair empathetic people development with strategic planning, team motivation, and "
                    "results-driven execution.\n\n"
                    "Today, I bring a rare cross-disciplinary perspective to education leadership, "
                    "corporate training, organizational growth, and community-centered initiatives. "
                    "Every room I step into—whether a lecture hall or a boardroom—is built around "
                    "trust, clarity, and lasting impact."
                ),
                philosophy_quote=(
                    "Great teachers build confident minds; great leaders turn that confidence "
                    "into collective momentum."
                ),
                email="your.email@example.com",
                phone="+977-98XXXXXXXX",
                location="Chitwan, Nepal",
                languages="English, Nepali",
                current_focus="Education Leadership & Business Strategy",
                linkedin_url="",
                facebook_url="",
                instagram_url="",
                website_url="",
            )
            self.stdout.write(self.style.SUCCESS("Created SiteProfile."))
        else:
            self.stdout.write("SiteProfile already exists — skipping.")

        stats_data = [
            ("Years in Teaching", "Classroom & mentoring excellence", 8, "+", "graduation", 1),
            ("Years in Business", "Cross-company leadership & growth", 3, "+", "briefcase", 2),
            ("Students Mentored", "Guided toward academic success", 1200, "+", "users", 3),
            ("Team & Workshops", "Training sessions & leadership meets", 60, "+", "star", 4),
        ]
        for label, sublabel, value, suffix, icon, order in stats_data:
            StatItem.objects.get_or_create(
                label=label,
                defaults={
                    "sublabel": sublabel,
                    "value": value,
                    "suffix": suffix,
                    "icon": icon,
                    "order": order,
                },
            )

        experiences_data = [
            {
                "role": "Star Director",
                "organization": "[Company Name — Business Division]",
                "category": Experience.CATEGORY_BUSINESS,
                "location": "Chitwan / Nepal",
                "period": "2024 – Present",
                "is_current": True,
                "badge": "Star Director",
                "summary": (
                    "Leading high-performing regional teams, driving strategic growth targets, "
                    "mentoring emerging leaders, and representing the organization in key "
                    "stakeholder and partnership initiatives."
                ),
                "highlights": (
                    "Directed multi-tier team operations while consistently surpassing quarterly growth goals\n"
                    "Designed leadership onboarding and motivational workshops for new associates\n"
                    "Built lasting client trust through consultative communication and transparent follow-up\n"
                    "Recognized for pairing disciplined execution with supportive team culture"
                ),
                "order": 1,
            },
            {
                "role": "Business Development & Team Coordinator",
                "organization": "[Previous Business Organization(s)]",
                "category": Experience.CATEGORY_BUSINESS,
                "location": "Nepal",
                "period": "2022 – 2024",
                "is_current": False,
                "badge": "Business Leadership",
                "summary": (
                    "Contributed across multiple business ventures—managing outreach strategy, "
                    "day-to-day operational coordination, sales coaching, and community engagement "
                    "events to accelerate brand visibility."
                ),
                "highlights": (
                    "Coordinated cross-functional campaigns connecting product value to audience needs\n"
                    "Delivered interactive training seminars that lifted team confidence and retention\n"
                    "Tracked KPIs, refined outreach workflows, and reported actionable growth insights\n"
                    "Strengthened B2B/B2C relationships through structured communication"
                ),
                "order": 2,
            },
            {
                "role": "Senior Educator & Academic Mentor",
                "organization": "[School / College Name]",
                "category": Experience.CATEGORY_EDUCATION,
                "location": "Chitwan, Nepal",
                "period": "2018 – 2022",
                "is_current": False,
                "badge": "Teaching • Leadership",
                "summary": (
                    "Guided diverse classrooms toward strong academic outcomes through engaging "
                    "lesson design, formative assessment, individualized student mentoring, and "
                    "active collaboration with faculty and parents."
                ),
                "highlights": (
                    "Developed structured annual lesson plans aligned with national curriculum standards\n"
                    "Mentored students on study habits, exam readiness, ethics, and public speaking\n"
                    "Collaborated with administration on co-curricular events and academic reviews\n"
                    "Maintained consistently strong student engagement and parent satisfaction"
                ),
                "order": 3,
            },
            {
                "role": "Classroom Teacher & Co-Curricular Lead",
                "organization": "[School / Academic Institution]",
                "category": Experience.CATEGORY_EDUCATION,
                "location": "Chitwan, Nepal",
                "period": "2014 – 2018",
                "is_current": False,
                "badge": "8+ Yrs Track",
                "summary": (
                    "Built the foundational pillar of an 8-year teaching career—fostering curious, "
                    "inclusive classrooms while organizing debate, quiz, and leadership activities "
                    "that nurtured well-rounded learners."
                ),
                "highlights": (
                    "Created accessible, activity-based teaching materials tailored to varied learning paces\n"
                    "Coached student groups for inter-school academic and speaking competitions\n"
                    "Conducted regular feedback sessions with families to support holistic student growth\n"
                    "Earned reputation among peers for reliability, warmth, and classroom discipline"
                ),
                "order": 4,
            },
        ]
        for exp in experiences_data:
            Experience.objects.get_or_create(
                role=exp["role"],
                organization=exp["organization"],
                defaults=exp,
            )

        education_data = [
            {
                "degree": "Bachelor of Education (B.Ed.)",
                "institution": "Balkumari College",
                "location": "Narayangadh, Chitwan, Nepal",
                "year_range": "[Graduation Year]",
                "is_featured": True,
                "entry_type": "degree",
                "description": (
                    "Completed an undergraduate degree focused on educational theory, pedagogy, "
                    "curriculum design, classroom psychology, and effective instructional delivery—"
                    "laying the academic foundation for eight years of teaching and lifelong mentoring."
                ),
                "highlights": "Pedagogy & Methodology, Educational Psychology, Curriculum Planning, Classroom Leadership, Academic Assessment",
                "order": 1,
            },
            {
                "degree": "Executive Leadership & Team Growth Seminars",
                "institution": "Corporate & Industry Programs",
                "location": "Nepal",
                "year_range": "2022 – 2025",
                "is_featured": False,
                "entry_type": "cert",
                "description": (
                    "Intensive training modules focused on strategic goal setting, people leadership, "
                    "motivational speaking, ethical sales coaching, and organizational culture."
                ),
                "highlights": "Team Building, Strategic Planning, Public Speaking",
                "order": 2,
            },
            {
                "degree": "Modern Classroom & Student Mentoring Workshops",
                "institution": "Academic Development Forums",
                "location": "Chitwan, Nepal",
                "year_range": "2016 – 2022",
                "is_featured": False,
                "entry_type": "cert",
                "description": (
                    "Continuous professional development in learner-centered instruction, formative "
                    "evaluation, inclusive classrooms, and digital teaching aids."
                ),
                "highlights": "Active Learning, Student Counseling, Digital Aids",
                "order": 3,
            },
        ]
        for edu in education_data:
            Education.objects.get_or_create(
                degree=edu["degree"],
                institution=edu["institution"],
                defaults=edu,
            )

        skills_data = [
            ("Curriculum & Lesson Design", Skill.CATEGORY_EDUCATION, 95, 1),
            ("Classroom Leadership", Skill.CATEGORY_EDUCATION, 96, 2),
            ("Student Mentoring & Counseling", Skill.CATEGORY_EDUCATION, 94, 3),
            ("Assessment & Academic Planning", Skill.CATEGORY_EDUCATION, 90, 4),
            ("Inclusive & Active Pedagogy", Skill.CATEGORY_EDUCATION, 92, 5),
            ("Executive Team Leadership", Skill.CATEGORY_LEADERSHIP, 93, 1),
            ("Business Growth & Strategy", Skill.CATEGORY_LEADERSHIP, 89, 2),
            ("Training & Motivational Coaching", Skill.CATEGORY_LEADERSHIP, 95, 3),
            ("Stakeholder & Client Relations", Skill.CATEGORY_LEADERSHIP, 91, 4),
            ("Operations & Goal Execution", Skill.CATEGORY_LEADERSHIP, 88, 5),
            ("Public Speaking & Presentations", Skill.CATEGORY_DIGITAL, 95, 1),
            ("Microsoft Office & Google Workspace", Skill.CATEGORY_DIGITAL, 88, 2),
            ("Digital Learning & Remote Tools", Skill.CATEGORY_DIGITAL, 84, 3),
            ("Workshop Facilitation", Skill.CATEGORY_DIGITAL, 93, 4),
            ("Web & Portfolio Foundations (HTML/CSS)", Skill.CATEGORY_DIGITAL, 76, 5),
        ]
        for name, category, proficiency, order in skills_data:
            Skill.objects.get_or_create(
                name=name,
                category=category,
                defaults={"proficiency": proficiency, "order": order},
            )

        achievements_data = [
            {
                "title": "Elevated to Star Director",
                "category": Achievement.CATEGORY_BUSINESS,
                "date_label": "2024",
                "impact_metric": "Star Director Title",
                "short_description": "Earned the Star Director designation through consistent leadership, team mentorship, and sustained business expansion.",
                "full_story": (
                    "Advancing to Star Director reflected years of disciplined consistency and a "
                    "people-first philosophy originally forged in the classroom. By focusing on "
                    "clear goals, ethical guidance, and hands-on coaching, our team built strong "
                    "trust with stakeholders and achieved standout milestones across multiple quarters."
                ),
                "is_featured": True,
                "order": 1,
            },
            {
                "title": "Eight Years of Transformative Teaching",
                "category": Achievement.CATEGORY_TEACHING,
                "date_label": "2014 – 2022",
                "impact_metric": "8+ Years Impact",
                "short_description": "Mentored generations of learners across academics, discipline, communication, and lifelong confidence.",
                "full_story": (
                    "Over nearly eight years as an educator, the greatest metric was never just "
                    "exam results—it was watching hesitant learners grow into articulate, curious, "
                    "and self-assured young adults. Through structured lesson plans, open dialogue "
                    "with parents, and co-curricular coaching, classrooms became communities of growth."
                ),
                "is_featured": True,
                "order": 2,
            },
            {
                "title": "High-Impact Leadership & Training Series",
                "category": Achievement.CATEGORY_RECOGNITION,
                "date_label": "2023 – 2025",
                "impact_metric": "60+ Sessions Led",
                "short_description": "Facilitated motivational workshops, onboarding bootcamps, and communication trainings for diverse teams.",
                "full_story": (
                    "Combining pedagogical clarity with real-world business insight, I designed "
                    "and facilitated interactive workshops covering goal clarity, effective "
                    "presentation skills, team accountability, and leadership mindset. Participants "
                    "consistently praised the sessions for being structured, uplifting, and immediately actionable."
                ),
                "is_featured": False,
                "order": 3,
            },
            {
                "title": "Cross-Industry Growth & Partnership Building",
                "category": Achievement.CATEGORY_BUSINESS,
                "date_label": "2022 – 2025",
                "impact_metric": "Multi-Company Experience",
                "short_description": "Successfully navigated varied business environments while maintaining strong client and partner trust.",
                "full_story": (
                    "Working across different companies strengthened my adaptability and strategic "
                    "range. Whether coordinating community outreach, aligning teams around targets, "
                    "or nurturing key client relationships, every engagement reinforced the value "
                    "of listening carefully and delivering on commitments."
                ),
                "is_featured": False,
                "order": 4,
            },
        ]
        for ach in achievements_data:
            Achievement.objects.get_or_create(
                title=ach["title"],
                defaults=ach,
            )

        testimonials_data = [
            {
                "name": "Academic Colleague",
                "role_title": "Senior Faculty Member",
                "organization": "[Partner School, Chitwan]",
                "quote": (
                    "An exceptionally calm, well-prepared educator whose classroom radiated respect "
                    "and curiosity. Students didn't just memorize lessons—they gained genuine confidence."
                ),
                "rating": 5,
                "order": 1,
            },
            {
                "name": "Regional Team Associate",
                "role_title": "Senior Team Lead",
                "organization": "[Business Organization]",
                "quote": (
                    "As a Star Director, they lead exactly like the best mentors do: clear standards, "
                    "deep patience, and unwavering encouragement. Our team's cohesion transformed under "
                    "their guidance."
                ),
                "rating": 5,
                "order": 2,
            },
            {
                "name": "Former Student",
                "role_title": "University Graduate",
                "organization": "Alumni Network",
                "quote": (
                    "Years later, I still remember the encouragement and discipline instilled in class. "
                    "Few teachers genuinely care about both your grades and the person you are becoming."
                ),
                "rating": 5,
                "order": 3,
            },
        ]
        for item in testimonials_data:
            Testimonial.objects.get_or_create(
                name=item["name"],
                role_title=item["role_title"],
                defaults=item,
            )

        self.stdout.write(self.style.SUCCESS("Portfolio seed data is ready! (Safe to re-run anytime.)"))
