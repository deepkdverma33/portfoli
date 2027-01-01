from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class SiteProfile(models.Model):
    """Singleton-style profile holding personal info and site-wide settings."""

    full_name = models.CharField(max_length=120)
    initials = models.CharField(max_length=4, default="PF", help_text="Short monogram shown in navbar badge.")
    tagline = models.CharField(max_length=200)
    availability_badge = models.CharField(
        max_length=120,
        default="Educator • Star Director • Strategic Leader",
    )
    rotating_roles = models.TextField(
        help_text="One role title per line for the animated hero display.",
        default=(
            "Dedicated Educator (8+ Years)\n"
            "Star Director & Business Leader\n"
            "Academic Mentor & Trainer\n"
            "Strategic Growth Consultant"
        ),
    )
    hero_summary = models.TextField(max_length=420)
    about_heading = models.CharField(max_length=180)
    about_paragraphs = models.TextField(
        help_text="Separate paragraphs with a blank line.",
    )
    philosophy_quote = models.CharField(max_length=280, blank=True)
    portrait = models.ImageField(upload_to="profile/", blank=True, null=True)
    resume = models.FileField(upload_to="resumes/", blank=True, null=True, help_text="Optional PDF CV/Resume.")
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    location = models.CharField(max_length=120, default="Chitwan, Nepal")
    languages = models.CharField(max_length=120, default="English, Nepali")
    current_focus = models.CharField(
        max_length=160,
        default="Education Leadership & Business Strategy",
    )
    linkedin_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    website_url = models.URLField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Site Profile"
        verbose_name_plural = "Site Profile"

    def __str__(self) -> str:
        return self.full_name

    @property
    def role_list(self) -> list[str]:
        return [line.strip() for line in self.rotating_roles.splitlines() if line.strip()]

    @property
    def about_paragraph_list(self) -> list[str]:
        return [p.strip() for p in self.about_paragraphs.split("\n\n") if p.strip()]


class StatItem(models.Model):
    label = models.CharField(max_length=80)
    sublabel = models.CharField(max_length=120, blank=True)
    value = models.PositiveIntegerField()
    suffix = models.CharField(max_length=10, default="+", blank=True)
    icon = models.CharField(
        max_length=40,
        default="award",
        help_text="Icon keyword: graduation, briefcase, users, award, trending, star",
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Impact Stat"
        verbose_name_plural = "Impact Stats"

    def __str__(self) -> str:
        return f"{self.value}{self.suffix} — {self.label}"


class Experience(models.Model):
    CATEGORY_EDUCATION = "education"
    CATEGORY_BUSINESS = "business"
    CATEGORY_CHOICES = [
        (CATEGORY_EDUCATION, "Education & Teaching"),
        (CATEGORY_BUSINESS, "Business & Leadership"),
    ]

    role = models.CharField(max_length=140)
    organization = models.CharField(max_length=160)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default=CATEGORY_EDUCATION)
    location = models.CharField(max_length=120, blank=True)
    period = models.CharField(max_length=80, help_text="e.g. 2023 – Present or 2016 – 2024")
    is_current = models.BooleanField(default=False)
    summary = models.TextField()
    highlights = models.TextField(
        blank=True,
        help_text="One key achievement or responsibility per line.",
    )
    badge = models.CharField(max_length=60, blank=True, help_text="Optional tag e.g. Star Director")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "-is_current", "id"]
        verbose_name = "Experience"
        verbose_name_plural = "Experience Timeline"

    def __str__(self) -> str:
        return f"{self.role} — {self.organization}"

    @property
    def highlight_list(self) -> list[str]:
        return [line.strip().lstrip("•- ") for line in self.highlights.splitlines() if line.strip()]


class Education(models.Model):
    degree = models.CharField(max_length=160)
    institution = models.CharField(max_length=180)
    location = models.CharField(max_length=120, blank=True)
    year_range = models.CharField(max_length=60)
    is_featured = models.BooleanField(default=False)
    entry_type = models.CharField(
        max_length=20,
        choices=[("degree", "Academic Degree"), ("cert", "Certification / Workshop")],
        default="degree",
    )
    description = models.TextField(blank=True)
    highlights = models.TextField(
        blank=True,
        help_text="Comma-separated focus areas or key tags.",
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-is_featured", "order", "id"]
        verbose_name = "Education & Certification"
        verbose_name_plural = "Education & Certifications"

    def __str__(self) -> str:
        return f"{self.degree} ({self.institution})"

    @property
    def tag_list(self) -> list[str]:
        return [t.strip() for t in self.highlights.split(",") if t.strip()]


class Skill(models.Model):
    CATEGORY_EDUCATION = "education"
    CATEGORY_LEADERSHIP = "leadership"
    CATEGORY_DIGITAL = "digital"
    CATEGORY_CHOICES = [
        (CATEGORY_EDUCATION, "Education & Pedagogy"),
        (CATEGORY_LEADERSHIP, "Business & Leadership"),
        (CATEGORY_DIGITAL, "Communication & Digital Fluency"),
    ]

    name = models.CharField(max_length=100)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default=CATEGORY_EDUCATION)
    proficiency = models.PositiveIntegerField(
        default=85,
        validators=[MinValueValidator(10), MaxValueValidator(100)],
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["category", "order", "id"]
        verbose_name = "Skill"
        verbose_name_plural = "Skills & Competencies"

    def __str__(self) -> str:
        return f"{self.name} ({self.proficiency}%)"


class Achievement(models.Model):
    CATEGORY_TEACHING = "teaching"
    CATEGORY_BUSINESS = "business"
    CATEGORY_RECOGNITION = "recognition"
    CATEGORY_CHOICES = [
        (CATEGORY_TEACHING, "Teaching Impact"),
        (CATEGORY_BUSINESS, "Business Growth"),
        (CATEGORY_RECOGNITION, "Recognition & Awards"),
    ]

    title = models.CharField(max_length=160)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default=CATEGORY_RECOGNITION)
    date_label = models.CharField(max_length=60, blank=True)
    impact_metric = models.CharField(max_length=60, blank=True, help_text="e.g. Top 5% Team or 98% Pass Rate")
    short_description = models.CharField(max_length=220)
    full_story = models.TextField()
    image = models.ImageField(upload_to="achievements/", blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-is_featured", "order", "id"]
        verbose_name = "Achievement"
        verbose_name_plural = "Achievements & Highlights"

    def __str__(self) -> str:
        return self.title


class Testimonial(models.Model):
    name = models.CharField(max_length=120)
    role_title = models.CharField(max_length=160)
    organization = models.CharField(max_length=160, blank=True)
    quote = models.TextField()
    rating = models.PositiveIntegerField(
        default=5,
        validators=[MinValueValidator(1), MaxValueValidator(5)],
    )
    avatar = models.ImageField(upload_to="testimonials/", blank=True, null=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Testimonial"
        verbose_name_plural = "Testimonials"

    def __str__(self) -> str:
        return f"{self.name} — {self.role_title}"

    @property
    def initials(self) -> str:
        parts = [p[0].upper() for p in self.name.split() if p]
        return "".join(parts[:2]) or "T"


class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=180)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact Message"
        verbose_name_plural = "Contact Messages"

    def __str__(self) -> str:
        status = "Read" if self.is_read else "New"
        return f"[{status}] {self.name}: {self.subject}"
