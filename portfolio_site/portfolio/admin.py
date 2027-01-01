from django.contrib import admin

from .models import (
    Achievement,
    ContactMessage,
    Education,
    Experience,
    SiteProfile,
    Skill,
    StatItem,
    Testimonial,
)


@admin.register(SiteProfile)
class SiteProfileAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "location", "updated_at")
    fieldsets = (
        ("Identity", {"fields": ("full_name", "initials", "tagline", "availability_badge", "portrait", "resume")}),
        ("Hero & About", {"fields": ("rotating_roles", "hero_summary", "about_heading", "about_paragraphs", "philosophy_quote")}),
        ("Contact & Details", {"fields": ("email", "phone", "location", "languages", "current_focus")}),
        ("Social Links", {"fields": ("linkedin_url", "facebook_url", "instagram_url", "website_url")}),
    )


@admin.register(StatItem)
class StatItemAdmin(admin.ModelAdmin):
    list_display = ("label", "value", "suffix", "icon", "order")
    list_editable = ("order",)


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("role", "organization", "category", "period", "is_current", "order")
    list_filter = ("category", "is_current")
    list_editable = ("order",)
    search_fields = ("role", "organization", "summary", "badge")


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ("degree", "institution", "entry_type", "year_range", "is_featured", "order")
    list_filter = ("entry_type", "is_featured")
    list_editable = ("order",)
    search_fields = ("degree", "institution", "location")


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "proficiency", "order")
    list_filter = ("category",)
    list_editable = ("proficiency", "order")
    search_fields = ("name",)


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "date_label", "impact_metric", "is_featured", "order")
    list_filter = ("category", "is_featured")
    list_editable = ("is_featured", "order")
    search_fields = ("title", "short_description", "full_story")


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("name", "role_title", "organization", "rating", "order")
    list_editable = ("order",)
    search_fields = ("name", "role_title", "quote")


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("subject", "name", "email", "is_read", "created_at")
    list_filter = ("is_read", "created_at")
    list_editable = ("is_read",)
    search_fields = ("name", "email", "subject", "message")
    readonly_fields = ("name", "email", "subject", "message", "created_at")

    def has_add_permission(self, request):
        return False
