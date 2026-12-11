from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import hash_password
from app.models.admin_user import AdminUser
from app.models.certification import Certification
from app.models.education import Education
from app.models.experience import Experience
from app.models.profile import Profile, SocialLink
from app.models.project import Project, ProjectTechnology
from app.models.settings import WebsiteSettings
from app.models.skill import Skill, SkillCategory


def seed_database(db: Session) -> None:
    settings = get_settings()

    # 1. Initial Admin User from environment variables (never hardcoded)
    if db.query(AdminUser).count() == 0 and settings.ADMIN_EMAIL and settings.ADMIN_PASSWORD:
        admin = AdminUser(
            email=settings.ADMIN_EMAIL,
            full_name=settings.ADMIN_NAME or "Sharath Kumar Samala",
            hashed_password=hash_password(settings.ADMIN_PASSWORD),
            is_active=True,
        )
        db.add(admin)

    # 2. Profile
    if db.query(Profile).count() == 0:
        profile = Profile(
            full_name="Sharath Kumar Samala",
            headline="Python Backend Developer | AI/ML Engineer",
            hero_title="Building Intelligence.\nEngineering Impact.",
            hero_subtitle="Ex-Cisco | Cisco Tech for Social Good Hackathon Winner 2026",
            short_intro=(
                "Building intelligent applications and reliable Backend Systems with Python, AI, and Automation.\n"
                "Turning complex ideas into practical solutions."
            ),
            about_description=(
                "Early-career Software Engineer with about a year of experience building Python "
                "backend services, REST API integrations, and workflow automation for enterprise "
                "operations at Cisco. Skilled in designing event-driven workflows with validation, "
                "dynamic routing, and exception handling, and in developing AI applications with "
                "FastAPI, LLMs, RAG, OCR, and computer vision.\n\n"
                "CCNA-certified, bringing networking context to automation and AI tools built for "
                "Cisco engineers. Winner of the Cisco Tech for Social Good Hackathon 2026 for "
                "FarmerVerify AI, a document-verification platform that reduced farmer onboarding "
                "from 14 days to under 2 hours."
            ),
            availability_status=True,
            availability_message="Available for opportunities",
            location="Hyderabad, Telangana, India",
            email="sharaths3092@gmail.com",
        )
        db.add(profile)

    # 3. Website Settings
    if db.query(WebsiteSettings).count() == 0:
        ws = WebsiteSettings(
            site_title="Sharath Kumar Samala — Python Backend Developer & AI/ML Engineer",
            brand_name="SHARATH KUMAR",
            nav_labels={
                "home": "Home",
                "about": "About",
                "experience": "Experience",
                "skills": "Skills",
                "projects": "Projects",
                "education": "Education",
                "contact": "Contact",
                "resume": "Resume",
            },
            contact_heading="Let's Build Something Reliable",
            contact_subheading=(
                "Open to Python backend engineering, AI/ML application development, "
                "and intelligent automation opportunities."
            ),
            footer_text="Engineered with Python, FastAPI, React, and PostgreSQL.",
            copyright_name="Sharath Kumar Samala",
            seo_title="Sharath Kumar Samala | Python Backend Developer & AI/ML Engineer",
            seo_description=(
                "Developer portfolio of Sharath Kumar Samala — Python Backend Developer and "
                "AI/ML Engineer specializing in FastAPI, REST APIs, RAG systems, LLMs, "
                "computer vision, and workflow automation."
            ),
            og_image_url="/og-image.png",
            theme_accent="#D4AF62",
        )
        db.add(ws)

    # 4. Social Links
    if db.query(SocialLink).count() == 0:
        links = [
            SocialLink(
                platform="github",
                label="GitHub",
                url="https://github.com/Ssk1604/",
                icon_name="Github",
                display_order=1,
                is_visible=True,
            ),
            SocialLink(
                platform="linkedin",
                label="LinkedIn",
                url="https://www.linkedin.com/in/sharath-kumar-samala-3a6330276",
                icon_name="Linkedin",
                display_order=2,
                is_visible=True,
            ),
            SocialLink(
                platform="email",
                label="Email",
                url="mailto:sharaths3092@gmail.com",
                icon_name="Mail",
                display_order=3,
                is_visible=True,
            ),
        ]
        db.add_all(links)

    # 5. Experience
    if db.query(Experience).count() == 0:
        exp = Experience(
            company="Cisco",
            position="Technical Apprentice",
            employment_type="Apprenticeship",
            location="Bangalore, India",
            start_date="Aug 2025",
            end_date="Aug 2026",
            is_current=False,
            description=(
                "Built Python backend automation, REST API integrations, and event-driven "
                "workflow orchestration for Cisco TAC SD-WAN case management and enterprise operations."
            ),
            responsibilities=[
                "Built Python automation for Cisco TAC SD-WAN case management, covering 4+ operations (status updates, note management, reassignment, and reporting) and replacing repetitive manual updates with rule-based workflows.",
                "Developed REST API integrations with JSON data processing, enabling reliable system-to-system communication across enterprise automation workflows.",
                "Designed a workflow orchestration layer with 4 core capabilities (validation, dynamic routing, exception handling, and event-driven processing) to keep automated case handling consistent.",
                "Built Python CSV reporting pipelines with configurable date-to-date extraction, enabling on-demand operational reports and reducing manual data preparation.",
                "Diagnosed and fixed issues across API responses, JSON parsing, and workflow execution, improving the reliability of automated processes.",
            ],
            technologies=[
                "Python",
                "REST APIs",
                "Automation",
                "Workflow Automation",
                "Data Pipelines",
                "Exception Handling",
            ],
            display_order=1,
            is_published=True,
        )
        db.add(exp)

    # 6. Skill Categories & Skills
    if db.query(SkillCategory).count() == 0:
        categories_data = [
            (
                "Programming & Backend",
                "programming-backend",
                "Server",
                1,
                ["Python", "SQL", "JavaScript", "FastAPI", "REST APIs", "JWT Auth"],
            ),
            (
                "AI, LLM & Vision",
                "ai-llm-vision",
                "BrainCircuit",
                2,
                [
                    "Machine Learning",
                    "Generative AI",
                    "LLM Integration",
                    "RAG",
                    "OCR",
                    "Computer Vision & OpenCV",
                ],
            ),
            (
                "Networking & Automation",
                "networking-automation",
                "Cpu",
                3,
                [
                    "CCNA",
                    "TCP/IP",
                    "Routing & Switching",
                    "Workflow Automation",
                    "Event-Driven Processing",
                    "Dynamic Routing",
                ],
            ),
            (
                "Databases & Storage",
                "databases-storage",
                "Database",
                4,
                ["MySQL", "MongoDB", "Vector Databases"],
            ),
            (
                "System Design & CS",
                "system-design-cs",
                "Code2",
                5,
                [
                    "System Design",
                    "Backend & API Architecture",
                    "Data Structures & Algorithms",
                    "OOP",
                    "SDLC",
                ],
            ),
            (
                "Tools",
                "tools",
                "Wrench",
                6,
                ["Git", "GitHub", "Postman"],
            ),
        ]
        for cat_name, cat_slug, cat_icon, cat_order, skill_names in categories_data:
            cat = SkillCategory(
                name=cat_name,
                slug=cat_slug,
                icon_name=cat_icon,
                display_order=cat_order,
            )
            db.add(cat)
            db.flush()
            for idx, s_name in enumerate(skill_names, start=1):
                db.add(
                    Skill(
                        category_id=cat.id,
                        name=s_name,
                        display_order=idx,
                        is_published=True,
                    )
                )

    # 7. Featured Projects
    if db.query(Project).count() == 0:
        projects_data = [
            {
                "title": "FarmerVerify AI",
                "slug": "farmerverify-ai",
                "short_description": (
                    "AI-powered document verification that cut farmer onboarding from 14 days to under 2 hours."
                ),
                "problem_statement": (
                    "Farmers for Forests, an NGO operating across rural Maharashtra, relied on manual "
                    "document verification to onboard farmers — a process that took up to 14 days per "
                    "applicant and was prone to error, duplication, and fraud."
                ),
                "technical_approach": (
                    "Designed and built an 8-stage AI verification pipeline that automates document "
                    "quality checks, OCR, identity matching, deduplication, and fraud detection.\n\n"
                    "The platform also includes a trilingual voice-guided chatbot and an admin "
                    "dashboard for staff review, reducing onboarding time to under 2 hours."
                ),
                "contribution": (
                    "Designed the end-to-end 8-stage verification pipeline architecture.\n"
                    "Implemented OpenCV quality checks, LLM-based OCR, and RapidFuzz fuzzy matching.\n"
                    "Applied secure coding practices: JWT authentication, input validation, and audit-compliant data governance.\n"
                    "Built the trilingual (English/Hindi/Marathi) voice-guided chatbot.\n"
                    "Built the AI-powered admin dashboard with visual document cross-check and one-click NGO database export."
                ),
                "implementation_concepts": [
                    "Reduced onboarding from 14 days to <2 hours",
                    "Document quality analysis (OpenCV)",
                    "OCR & entity matching (GPT-4.1 Vision)",
                    "Duplicate detection & fraud checks",
                    "Multilingual AI Chatbot (EN, HI, MR)",
                    "Admin review & reporting dashboard",
                ],
                "technologies": [
                    "Python",
                    "FastAPI",
                    "OpenCV",
                    "GPT-4.1 Vision",
                    "RapidFuzz",
                    "JavaScript",
                    "JWT",
                ],
                "visualization_type": "ocr",
                "github_url": "https://github.com/Ssk1604/FarmerVerify-AI",
                "is_featured": True,
                "is_published": True,
                "display_order": 1,
            },
            {
                "title": "Shipment Delay Prediction System",
                "slug": "shipment-delay-prediction-system",
                "short_description": (
                    "Machine learning system designed to predict shipment delays and simulate "
                    "downstream operational disruptions."
                ),
                "problem_statement": (
                    "Supply chain teams lack visibility into how upstream transit delays propagate "
                    "across downstream nodes and impact overall delivery SLAs."
                ),
                "technical_approach": (
                    "Engineered operational datasets and domain features using Pandas and NumPy. "
                    "Trained Random Forest Regressor and Classifier models evaluated with MAE, RMSE, "
                    "R-squared, F1, and ROC metrics, paired with a delay propagation simulator for "
                    "what-if operational analysis and feature explainability."
                ),
                "contribution": (
                    "Implemented data generation, feature engineering, Random Forest modeling, "
                    "evaluation pipelines, and delay propagation simulation."
                ),
                "implementation_concepts": [
                    "Data generation",
                    "Feature engineering",
                    "Random Forest Regressor",
                    "Random Forest Classifier",
                    "Model evaluation (MAE, RMSE, R-squared, F1, ROC)",
                    "Delay propagation simulation",
                ],
                "technologies": ["Python", "Scikit-learn", "Pandas", "NumPy", "Random Forest"],
                "visualization_type": "random_forest",
                "github_url": "https://github.com/Ssk1604/shipment-ETA-prediction",
                "is_featured": True,
                "is_published": True,
                "display_order": 2,
            },
            {
                "title": "CLIQ — Contextual Live Intelligence Quotient",
                "slug": "cliq-contextual-live-intelligence-quotient",
                "short_description": (
                    "Offline-first, agentic AI assistant for Cisco Network Engineers combining "
                    "LLM-driven reasoning with Retrieval-Augmented Generation (RAG)."
                ),
                "problem_statement": (
                    "Network engineers working in restricted or air-gapped environments need fast, "
                    "accurate CLI command guidance and contextual documentation lookup without relying "
                    "on external internet connectivity."
                ),
                "technical_approach": (
                    "Built a Python/FastAPI backend for contextual vector retrieval and agentic AI "
                    "workflows, integrated with a React and xterm.js web terminal interface for "
                    "command suggestions, typo assistance, and offline documentation retrieval."
                ),
                "contribution": (
                    "Developed the FastAPI RAG retrieval backend, LLM reasoning workflows, and "
                    "React + xterm.js web terminal interface."
                ),
                "implementation_concepts": [
                    "Offline-first agentic AI assistant",
                    "Retrieval-Augmented Generation (RAG)",
                    "Python / FastAPI contextual retrieval",
                    "React + xterm.js web terminal",
                    "Network command & typo assistance",
                    "Intelligent documentation retrieval",
                ],
                "technologies": ["Python", "FastAPI", "RAG", "React", "xterm.js"],
                "visualization_type": "rag",
                "is_featured": True,
                "is_published": True,
                "display_order": 3,
            },
        ]

        for p_data in projects_data:
            techs = p_data.pop("technologies")
            project = Project(**p_data)
            db.add(project)
            db.flush()
            for idx, t_name in enumerate(techs, start=1):
                db.add(ProjectTechnology(project_id=project.id, name=t_name, display_order=idx))

    # 8. Education
    if db.query(Education).count() == 0:
        db.add(
            Education(
                institution="Sri Indu College of Engineering and Technology, Hyderabad",
                degree="Bachelor of Technology",
                field_of_study="Computer Science and Engineering",
                start_date="Aug 2020",
                end_date="April 2024",
                description="GPA: 7.8",
                is_placeholder=False,
                display_order=1,
                is_published=True,
            )
        )

    # 9. Certifications & Achievements
    if db.query(Certification).count() == 0:
        db.add_all(
            [
                Certification(
                    name="Cisco Certified Network Associate (CCNA)",
                    issuing_organization="Cisco",
                    issue_date=None,
                    credential_url=None,
                    is_placeholder=False,
                    display_order=1,
                    is_published=True,
                ),
                Certification(
                    name="Winner — Cisco Tech for Social Good Hackathon 2026 (FarmerVerify AI)",
                    issuing_organization="Cisco (Recognized by SVP Leadership)",
                    issue_date="2026",
                    credential_url=None,
                    is_placeholder=False,
                    display_order=2,
                    is_published=True,
                ),
            ]
        )

    db.commit()
