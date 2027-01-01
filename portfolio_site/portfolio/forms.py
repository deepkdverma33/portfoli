from django import forms

from .models import ContactMessage


class ContactForm(forms.ModelForm):
    # Honeypot anti-spam field (hidden via CSS; real users leave it blank)
    website = forms.CharField(
        required=False,
        widget=forms.TextInput(
            attrs={
                "tabindex": "-1",
                "autocomplete": "off",
                "aria-hidden": "true",
                "class": "hp-field",
            }
        ),
    )

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "subject", "message"]
        widgets = {
            "name": forms.TextInput(
                attrs={
                    "placeholder": " ",
                    "autocomplete": "name",
                    "maxlength": "120",
                    "class": "form-input",
                }
            ),
            "email": forms.EmailInput(
                attrs={
                    "placeholder": " ",
                    "autocomplete": "email",
                    "class": "form-input",
                }
            ),
            "subject": forms.TextInput(
                attrs={
                    "placeholder": " ",
                    "maxlength": "180",
                    "class": "form-input",
                }
            ),
            "message": forms.Textarea(
                attrs={
                    "placeholder": " ",
                    "rows": 5,
                    "class": "form-input form-textarea",
                }
            ),
        }

    def clean_name(self):
        name = (self.cleaned_data.get("name") or "").strip()
        if len(name) < 2:
            raise forms.ValidationError("Please enter your full name.")
        return name

    def clean_subject(self):
        subject = (self.cleaned_data.get("subject") or "").strip()
        if len(subject) < 3:
            raise forms.ValidationError("Please provide a brief subject.")
        return subject

    def clean_message(self):
        message = (self.cleaned_data.get("message") or "").strip()
        if len(message) < 10:
            raise forms.ValidationError("Please write at least 10 characters in your message.")
        return message
