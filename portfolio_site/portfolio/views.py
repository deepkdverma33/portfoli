import json
import logging

from django.conf import settings
from django.contrib import messages
from django.core.mail import send_mail
from django.http import FileResponse, Http404, JsonResponse
from django.shortcuts import redirect, render
from django.views.decorators.http import require_GET, require_POST

from .forms import ContactForm
from .models import (
    Achievement,
    Education,
    Experience,
    SiteProfile,
    Skill,
    StatItem,
    Testimonial,
)

logger = logging.getLogger(__name__)


def _build_portfolio_context(form=None):
    profile = SiteProfile.objects.first()
    stats = list(StatItem.objects.all())
    experiences = list(Experience.objects.all())
    featured_edu = list(Education.objects.filter(entry_type="degree"))
    certifications = list(Education.objects.filter(entry_type="cert"))
    achievements = list(Achievement.objects.all())
    testimonials = list(Testimonial.objects.all())

    skills_grouped = [
        {
            "key": Skill.CATEGORY_EDUCATION,
            "title": "Education & Pedagogy",
            "subtitle": "Eight years shaping confident, curious learners",
            "icon": "graduation",
            "items": list(Skill.objects.filter(category=Skill.CATEGORY_EDUCATION)),
        },
        {
            "key": Skill.CATEGORY_LEADERSHIP,
            "title": "Business & Leadership",
            "subtitle": "Executive clarity from Star Director experience",
            "icon": "briefcase",
            "items": list(Skill.objects.filter(category=Skill.CATEGORY_LEADERSHIP)),
        },
        {
            "key": Skill.CATEGORY_DIGITAL,
            "title": "Communication & Digital Fluency",
            "subtitle": "Tools that amplify teaching and strategic leadership",
            "icon": "sparkles",
            "items": list(Skill.objects.filter(category=Skill.CATEGORY_DIGITAL)),
        },
    ]

    roles = profile.role_list if profile else [
        "Dedicated Educator (8+ Years)",
        "Star Director & Business Leader",
        "Academic Mentor & Trainer",
    ]

    achievements_payload = [
        {
            "id": a.id,
            "title": a.title,
            "category": a.get_category_display(),
            "date": a.date_label,
            "metric": a.impact_metric,
            "summary": a.short_description,
            "story": a.full_story,
            "image": a.image.url if a.image else "",
        }
        for a in achievements
    ]

    return {
        "profile": profile,
        "stats": stats,
        "experiences": experiences,
        "featured_edu": featured_edu,
        "certifications": certifications,
        "skills_grouped": skills_grouped,
        "achievements": achievements,
        "achievements_json": json.dumps(achievements_payload),
        "roles_json": json.dumps(roles),
        "testimonials": testimonials,
        "contact_form": form or ContactForm(),
    }


@require_GET
def home(request):
    return render(request, "portfolio/home.html", _build_portfolio_context())


@require_POST
def contact_submit(request):
    is_ajax = request.headers.get("X-Requested-With") == "XMLHttpRequest" or (
        "application/json" in request.headers.get("Accept", "")
    )
    form = ContactForm(request.POST)

    # Silent spam discard if honeypot was filled
    if form.data.get("website"):
        success_msg = "Thank you for reaching out! Your message has been received."
        if is_ajax:
            return JsonResponse({"ok": True, "message": success_msg})
        messages.success(request, success_msg)
        return redirect("/#contact")

    if form.is_valid():
        submission = form.save()
        recipient = getattr(settings, "CONTACT_RECIPIENT_EMAIL", "")
        if recipient:
            try:
                send_mail(
                    subject=f"[Portfolio Inquiry] {submission.subject}",
                    message=(
                        f"From: {submission.name} <{submission.email}>\n\n"
                        f"{submission.message}"
                    ),
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[recipient],
                    fail_silently=True,
                )
            except Exception:  # pragma: no cover
                logger.exception("Failed sending contact notification email.")

        success_msg = "Thank you! Your message has been saved and I will respond shortly."
        if is_ajax:
            return JsonResponse({"ok": True, "message": success_msg})
        messages.success(request, success_msg)
        return redirect("/#contact")

    errors = {field: [str(err) for err in errs] for field, errs in form.errors.items()}
    if is_ajax:
        return JsonResponse(
            {
                "ok": False,
                "message": "Please review the highlighted fields and try again.",
                "errors": errors,
            },
            status=400,
        )

    messages.error(request, "Please check your form details and try again.")
    return render(request, "portfolio/home.html", _build_portfolio_context(form=form), status=400)


@require_GET
def download_cv(request):
    profile = SiteProfile.objects.first()
    if not profile or not profile.resume:
        raise Http404("Resume has not been uploaded yet.")
    try:
        file_handle = profile.resume.open("rb")
    except FileNotFoundError as exc:
        raise Http404("Resume file not found.") from exc
    filename = profile.resume.name.rsplit("/", 1)[-1]
    return FileResponse(file_handle, as_attachment=True, filename=filename)
